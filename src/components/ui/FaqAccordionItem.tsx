import type { BaseComponentProps } from '@/types';
import { cn } from '@/lib/utils';

export interface FaqAccordionItemProps extends BaseComponentProps {
  itemId: string;
  isOpen: boolean;
  onToggle: () => void;
  delayMs?: number;
}

export function FaqAccordionItem({
  itemId,
  heading,
  subheading,
  text,
  isOpen,
  onToggle,
  delayMs,
  children,
  className,
}: FaqAccordionItemProps) {
  if (!heading && !text && !children) return null;

  const panelId = `${itemId}-panel`;
  const triggerId = `${itemId}-trigger`;

  return (
    <div
      className={cn('reveal py-3.5 sm:py-4', className)}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {heading ? (
        <h3>
          <button
            id={triggerId}
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={onToggle}
            className="flex min-h-10 w-full cursor-pointer items-center justify-between gap-4 text-left text-sm font-medium text-neutral-900"
          >
            <span>{heading}</span>
            <span
              aria-hidden="true"
              className={cn(
                'text-xl font-light text-neutral-500 transition-transform duration-300',
                isOpen && 'rotate-45'
              )}
            >
              +
            </span>
          </button>
        </h3>
      ) : null}

      {subheading ? (
        <p className="mt-1 text-xs-tight text-neutral-600">{subheading}</p>
      ) : null}

      {text || children ? (
        <div
          id={panelId}
          role="region"
          aria-labelledby={triggerId}
          className={cn(
            'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
            isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          )}
        >
          <div className="overflow-hidden">
            {text ? (
              <p className="max-w-md pt-2 text-xs leading-relaxed text-neutral-600">
                {text}
              </p>
            ) : null}
            {children ? <div className="pt-2">{children}</div> : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
