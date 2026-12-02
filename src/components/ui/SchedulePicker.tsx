'use client';

import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type MouseEvent as ReactMouseEvent,
  type Ref,
} from 'react';
import type { ScheduleState } from '@/types';
import { useLocale } from '@/context/LocaleContext';
import { DAYS_SHORT, MONTHS_FULL } from '@/constants/dictionary';
import { TIME_PRESETS } from '@/constants/units';
import { cn, formatShortDate, isSameDay, padTwo } from '@/lib/utils';

export interface SchedulePickerHandle {
  openField: (field: 'start' | 't1' | 't2') => void;
}

export interface SchedulePickerProps {
  schedule: ScheduleState;
  onChange: (next: ScheduleState) => void;
  pickerRef?: Ref<SchedulePickerHandle>;
  asContents?: boolean;
  className?: string;
}

type ActivePopover = 'date' | 't1' | 't2' | null;

const HOURS = Array.from({ length: 24 }, (_, h) => ({ id: `wh-${h}`, value: h }));
const MINUTES = Array.from({ length: 60 }, (_, m) => ({ id: `wm-${m}`, value: m }));

interface WheelColumnProps {
  items: { id: string; value: number }[];
  value: number;
  onSelect: (val: number) => void;
}

/**
 * 1:1 iOS-style vertical scroll wheel column from index.html (opacity + scale falloff, drag & click snap).
 */
function WheelColumn({ items, value, onSelect }: WheelColumnProps) {
  const colRef = useRef<HTMLDivElement | null>(null);
  const dragState = useRef({ down: false, drag: false, y0: 0, s0: 0 });

  const getRowHeight = (el: HTMLDivElement) => {
    const first = el.firstElementChild as HTMLElement | null;
    return first ? first.offsetHeight || 28 : 28;
  };

  const paintWheel = useCallback(
    (emitChange: boolean) => {
      const el = colRef.current;
      if (!el) return;
      const rowH = getRowHeight(el);
      const last = items.length - 1;
      const pos = el.scrollTop / rowH;
      const idx = Math.max(0, Math.min(last, Math.round(pos)));
      if (emitChange) onSelect(idx);

      Array.from(el.children).forEach((child, j) => {
        const node = child as HTMLElement;
        const dist = Math.abs(j - pos);
        node.style.opacity = String(Math.max(0.1, 1 - dist * 0.35));
        node.style.transform = `scale(${Math.max(0.75, 1 - dist * 0.07)})`;
        node.style.fontWeight = j === idx ? '600' : '400';
      });
    },
    [items.length, onSelect]
  );

  useEffect(() => {
    const el = colRef.current;
    if (!el) return;
    const rowH = getRowHeight(el);
    el.scrollTop = Math.max(0, (value - 2) * rowH);
    paintWheel(false);
    const raf = window.requestAnimationFrame(() => {
      el.scrollTo({ top: value * rowH, behavior: 'smooth' });
    });
    return () => window.cancelAnimationFrame(raf);
    // Only run on mount or when programmatic preset updates jump more than 0 rows
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scrollToIndex = (idx: number) => {
    const el = colRef.current;
    if (!el) return;
    const rowH = getRowHeight(el);
    el.scrollTo({ top: idx * rowH, behavior: 'smooth' });
  };

  useEffect(() => {
    const el = colRef.current;
    if (!el) return;
    const rowH = getRowHeight(el);
    const curIdx = Math.round(el.scrollTop / rowH);
    if (curIdx !== value && !dragState.current.down) {
      el.scrollTo({ top: value * rowH, behavior: 'smooth' });
    }
  }, [value]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = colRef.current;
    if (!el) return;
    dragState.current = { down: true, drag: false, y0: e.clientY, s0: el.scrollTop };
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const st = dragState.current;
    const el = colRef.current;
    if (!st.down || !el) return;
    const dy = e.clientY - st.y0;
    if (!st.drag && Math.abs(dy) > 3) {
      st.drag = true;
      el.setPointerCapture(e.pointerId);
      el.classList.remove('snap-mandatory');
    }
    if (st.drag) {
      el.scrollTop = st.s0 - dy;
    }
  };

  const handlePointerEnd = () => {
    const st = dragState.current;
    const el = colRef.current;
    if (!st.down || !el) return;
    st.down = false;
    if (st.drag) {
      const rowH = getRowHeight(el);
      el.classList.add('snap-mandatory');
      el.scrollTo({ top: Math.round(el.scrollTop / rowH) * rowH, behavior: 'smooth' });
    }
  };

  const handleClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    const st = dragState.current;
    const el = colRef.current;
    if (!el) return;
    if (st.drag) {
      st.drag = false;
      return;
    }
    const rowH = getRowHeight(el);
    const padTop = rowH * 3;
    const j = Math.floor(
      (e.clientY - el.getBoundingClientRect().top + el.scrollTop - padTop) / rowH
    );
    if (j >= 0 && j < items.length) {
      scrollToIndex(j);
    }
  };

  return (
    <div
      ref={colRef}
      onScroll={() => paintWheel(true)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onClick={handleClick}
      className="no-scrollbar relative z-10 h-[12.25rem] w-16 cursor-grab snap-y snap-mandatory overflow-y-auto py-[5.25rem] text-center"
    >
      {items.map((item) => (
        <div
          key={item.id}
          className="wheel-item h-7 cursor-pointer snap-center select-none text-base leading-7"
        >
          {padTwo(item.value)}
        </div>
      ))}
    </div>
  );
}

export function SchedulePicker({
  schedule,
  onChange,
  pickerRef,
  asContents = false,
  className,
}: SchedulePickerProps) {
  const { locale, t } = useLocale();
  const dateBoxRef = useRef<HTMLDivElement | null>(null);
  const timeBoxRef = useRef<HTMLDivElement | null>(null);
  const popRef = useRef<HTMLDivElement | null>(null);

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [activePopover, setActivePopover] = useState<ActivePopover>(null);
  const [popAnimOpen, setPopAnimOpen] = useState(false);
  const [draftDates, setDraftDates] = useState<{ start: Date | null; end: Date | null }>({
    start: schedule.startDate,
    end: schedule.endDate,
  });
  const [viewMonth, setViewMonth] = useState<Date>(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [draftHour, setDraftHour] = useState<number>(9);
  const [draftMinute, setDraftMinute] = useState<number>(0);

  const closePopover = useCallback(() => {
    setPopAnimOpen(false);
    window.setTimeout(() => setActivePopover(null), 200);
  }, []);

  const openDatePicker = () => {
    setDraftDates({ start: schedule.startDate, end: schedule.endDate });
    const base = schedule.startDate || today;
    setViewMonth(new Date(base.getFullYear(), base.getMonth(), 1));
    setActivePopover('date');
    window.requestAnimationFrame(() =>
      window.requestAnimationFrame(() => setPopAnimOpen(true))
    );
  };

  const openTimePicker = (target: 't1' | 't2') => {
    const raw =
      target === 't1'
        ? schedule.pickupTime || '09:00'
        : schedule.returnTime || '17:00';
    const [h, m] = raw.split(':').map(Number);
    setDraftHour(Number.isFinite(h) ? h : 9);
    setDraftMinute(Number.isFinite(m) ? m : 0);
    setActivePopover(target);
    window.requestAnimationFrame(() =>
      window.requestAnimationFrame(() => setPopAnimOpen(true))
    );
  };

  useImperativeHandle(pickerRef, () => ({
    openField: (field) => {
      if (field === 'start') openDatePicker();
      else openTimePicker(field);
    },
  }));

  useEffect(() => {
    if (!activePopover) return;
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        popRef.current?.contains(target) ||
        dateBoxRef.current?.contains(target) ||
        timeBoxRef.current?.contains(target)
      ) {
        return;
      }
      closePopover();
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePopover();
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [activePopover, closePopover]);

  const calendarCells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const leadEmpty = (new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const blanks = Array.from({ length: leadEmpty }, (_, idx) => ({
      id: `blank-${year}-${month}-${idx}`,
      day: null as number | null,
      date: null as Date | null,
    }));

    const days = Array.from({ length: daysInMonth }, (_, idx) => {
      const dayNum = idx + 1;
      return {
        id: `day-${year}-${month}-${dayNum}`,
        day: dayNum,
        date: new Date(year, month, dayNum),
      };
    });

    return [...blanks, ...days];
  }, [viewMonth]);

  const canGoPrevMonth =
    viewMonth > new Date(today.getFullYear(), today.getMonth(), 1);

  const handleSelectDay = (date: Date) => {
    if (!draftDates.start || draftDates.end) {
      setDraftDates({ start: date, end: null });
    } else if (date < draftDates.start) {
      setDraftDates({ start: date, end: null });
    } else {
      setDraftDates({ start: draftDates.start, end: date });
    }
  };

  const handleConfirmDates = () => {
    if (!draftDates.start) return;
    onChange({
      ...schedule,
      startDate: draftDates.start,
      endDate: draftDates.end || draftDates.start,
    });
    closePopover();
  };

  const handleResetDates = () => {
    setDraftDates({ start: null, end: null });
    onChange({ ...schedule, startDate: null, endDate: null });
  };

  const handleConfirmTime = () => {
    const formatted = `${padTwo(draftHour)}:${padTwo(draftMinute)}`;
    if (activePopover === 't1') {
      const nextState = { ...schedule, pickupTime: formatted };
      onChange(nextState);
      const [retH, retM] = (schedule.returnTime || '17:00').split(':').map(Number);
      setDraftHour(retH);
      setDraftMinute(retM);
      setActivePopover('t2');
    } else if (activePopover === 't2') {
      onChange({ ...schedule, returnTime: formatted });
      closePopover();
    }
  };

  const handleResetTime = () => {
    if (activePopover === 't1') {
      onChange({ ...schedule, pickupTime: null });
    } else if (activePopover === 't2') {
      onChange({ ...schedule, returnTime: null });
    }
    closePopover();
  };

  const selectedTimeStr = `${padTwo(draftHour)}:${padTwo(draftMinute)}`;

  const fieldsContent = (
    <>
      {/* Date Box */}
      <div ref={dateBoxRef} className="relative">
        <div className="picker-box">
          <button
            type="button"
            onClick={openDatePicker}
            className="px-3.5 py-0.5 text-left sm:px-4"
          >
            <span className="block text-xs-tight text-neutral-600">{t.lblStart}</span>
            <span
              className={cn(
                'mt-0.5 block truncate text-xs sm:text-sm-tight',
                schedule.startDate ? 'font-medium text-neutral-900' : 'text-neutral-500'
              )}
            >
              {schedule.startDate ? formatShortDate(schedule.startDate, locale) : t.phDate}
            </span>
          </button>

          <button
            type="button"
            onClick={openDatePicker}
            className="px-3.5 py-0.5 text-left sm:px-4"
          >
            <span className="block text-xs-tight text-neutral-600">{t.lblEnd}</span>
            <span
              className={cn(
                'mt-0.5 block truncate text-xs sm:text-sm-tight',
                schedule.endDate ? 'font-medium text-neutral-900' : 'text-neutral-500'
              )}
            >
              {schedule.endDate ? formatShortDate(schedule.endDate, locale) : t.phDate}
            </span>
          </button>
        </div>

        {activePopover === 'date' ? (
          <div
            ref={popRef}
            role="dialog"
            aria-label={t.pickDateTitle}
            className={cn(
              'pop-panel absolute left-0 top-full z-50 mt-1.5 w-[18.75rem] max-w-[calc(100vw-2rem)] rounded-md border border-neutral-200 bg-white p-4 text-left text-neutral-900 shadow-lg',
              popAnimOpen ? 'pop-open' : 'pop-closed'
            )}
          >
            <h3 className="text-sm font-semibold">{t.pickDateTitle}</h3>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs font-semibold">
                {MONTHS_FULL[locale][viewMonth.getMonth()]} {viewMonth.getFullYear()}
              </span>
              <span className="flex gap-1">
                <button
                  type="button"
                  disabled={!canGoPrevMonth}
                  aria-label={t.prevMonth}
                  onClick={() =>
                    setViewMonth(
                      new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1)
                    )
                  }
                  className="rounded px-2 py-1 text-xs hover:bg-neutral-100 disabled:opacity-30"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label={t.nextMonth}
                  onClick={() =>
                    setViewMonth(
                      new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1)
                    )
                  }
                  className="rounded px-2 py-1 text-xs hover:bg-neutral-100"
                >
                  ›
                </button>
              </span>
            </div>

            <div className="mt-3 grid grid-cols-7 text-center text-xs-tight text-neutral-400">
              {DAYS_SHORT[locale].map((d) => (
                <span key={d.id} className="py-1">
                  {d.label}
                </span>
              ))}
            </div>

            <div className="mt-1 grid grid-cols-7 text-center">
              {calendarCells.map((cell) => {
                if (!cell.date || cell.day === null) {
                  return <span key={cell.id} />;
                }
                const isPast = cell.date < today;
                const isSelectedEdge =
                  isSameDay(cell.date, draftDates.start) ||
                  isSameDay(cell.date, draftDates.end);
                const isBetween = Boolean(
                  draftDates.start &&
                    draftDates.end &&
                    cell.date > draftDates.start &&
                    cell.date < draftDates.end
                );

                return (
                  <button
                    key={cell.id}
                    type="button"
                    disabled={isPast}
                    onClick={() => cell.date && handleSelectDay(cell.date)}
                    className={cn(
                      'h-9 text-xs',
                      isPast
                        ? 'text-neutral-300 line-through'
                        : isSelectedEdge
                          ? 'rounded-md bg-blue-600 text-white'
                          : isBetween
                            ? 'bg-neutral-100'
                            : 'rounded hover:bg-neutral-100'
                    )}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={handleResetDates}
                className="text-xs font-medium underline"
              >
                {t.resetBtn}
              </button>
              <button
                type="button"
                onClick={handleConfirmDates}
                className="rounded bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-700"
              >
                {t.pickDateBtn}
              </button>
            </div>
          </div>
        ) : null}
      </div>

      {/* Time Box */}
      <div ref={timeBoxRef} className="relative">
        <div className="picker-box">
          <button
            type="button"
            onClick={() => openTimePicker('t1')}
            className="px-3.5 py-0.5 text-left sm:px-4"
          >
            <span className="block text-xs-tight text-neutral-600">{t.lblT1}</span>
            <span
              className={cn(
                'mt-0.5 block text-xs sm:text-sm-tight',
                schedule.pickupTime ? 'font-medium text-neutral-900' : 'text-neutral-500'
              )}
            >
              {schedule.pickupTime || t.phTime}
            </span>
          </button>

          <button
            type="button"
            onClick={() => openTimePicker('t2')}
            className="px-3.5 py-0.5 text-left sm:px-4"
          >
            <span className="block text-xs-tight text-neutral-600">{t.lblT2}</span>
            <span
              className={cn(
                'mt-0.5 block text-xs sm:text-sm-tight',
                schedule.returnTime ? 'font-medium text-neutral-900' : 'text-neutral-500'
              )}
            >
              {schedule.returnTime || t.phTime}
            </span>
          </button>
        </div>

        {activePopover === 't1' || activePopover === 't2' ? (
          <div
            ref={popRef}
            role="dialog"
            aria-label={activePopover === 't1' ? t.pickT1Title : t.pickT2Title}
            className={cn(
              'pop-panel absolute left-0 top-full z-50 mt-1.5 w-[17.5rem] max-w-[calc(100vw-2rem)] rounded-md border border-neutral-200 bg-white p-4 text-left text-neutral-900 shadow-lg sm:right-0 sm:left-auto',
              popAnimOpen ? 'pop-open' : 'pop-closed'
            )}
          >
            <h3 className="text-sm font-semibold">
              {activePopover === 't1' ? t.pickT1Title : t.pickT2Title}
            </h3>

            <div className="relative mt-3 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-[5.25rem] h-7 rounded bg-neutral-100"
              />
              <WheelColumn
                key={`wh-${activePopover}`}
                items={HOURS}
                value={draftHour}
                onSelect={setDraftHour}
              />
              <span className="relative z-10 px-1 text-sm font-medium">:</span>
              <WheelColumn
                key={`wm-${activePopover}`}
                items={MINUTES}
                value={draftMinute}
                onSelect={setDraftMinute}
              />
            </div>

            <p className="mt-3 text-xs-tight text-neutral-500">{t.pickTimeQuick}</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {TIME_PRESETS.map((preset) => {
                const isSelected = preset.value === selectedTimeStr;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      const [ph, pm] = preset.value.split(':').map(Number);
                      setDraftHour(ph);
                      setDraftMinute(pm);
                    }}
                    className={cn(
                      'rounded border px-2.5 py-1 text-xs-tight font-medium',
                      isSelected
                        ? 'border-blue-500 bg-blue-50 text-blue-900'
                        : 'border-neutral-200 hover:bg-neutral-100'
                    )}
                  >
                    {preset.value}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={handleResetTime}
                className="text-xs font-medium underline"
              >
                {t.resetBtn}
              </button>
              <button
                type="button"
                onClick={handleConfirmTime}
                className="rounded bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-700"
              >
                {t.pickTimeBtn}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </>
  );

  if (asContents) {
    return fieldsContent;
  }

  return <div className={cn('grid gap-2 md:grid-cols-2', className)}>{fieldsContent}</div>;
}
