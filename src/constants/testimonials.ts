import type { TestimonialItem } from '@/types';

export const TESTIMONIAL_ITEMS: TestimonialItem[] = [
  {
    id: 'review-fatima',
    authorName: 'Fatima',
    city: 'Bogor',
    avatar: '/images/fatima.webp',
    quote: {
      id: 'Udah beberapa kali sewa di TRAVERENT BOGOR, dan baru kemaren sewa di cabang yg Bandung ini. Kualitas pelayanannya sama. Crewnya ramah, ontime juga, jelasnya jg bagus 👍',
      en: 'I have rented several times at TRAVERENT BOGOR, and recently rented at this Bandung branch. Same great service quality. The crew is friendly, punctual, and explains things clearly 👍',
    },
  },
  {
    id: 'review-amos',
    authorName: 'Amos',
    city: 'Malang',
    avatar: '/images/amos.webp',
    quote: {
      id: 'Stafnya ramah banget. Motor kualitas bagus, jadi gak was-was traveling. Admin jelasinnya to the point, ga bertele-tele. Pro banget pokoknya. Recommended utk sewa motor di Bandung.',
      en: 'The staff is super friendly. Great motorbike quality, so no worries while traveling. The admin explains everything to the point and very professionally. Recommended for motorbike rental in Bandung.',
    },
  },
  {
    id: 'review-thalita',
    authorName: 'Thalita',
    city: 'Jakarta',
    avatar: '/images/thalita.webp',
    quote: {
      id: 'TRAVERENT sangat membantu bagi para backpacker, respons cepat dan harga terjangkau. Pengiriman tepat waktu dan motor dalam kondisi baik. Sangat direkomendasikan!',
      en: 'TRAVERENT is super helpful for backpackers, fast response and affordable prices. On-time delivery and the motorbike is in great condition. Highly recommended!',
    },
  },
];
