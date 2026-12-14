export interface EventPhotoItem {
  id: string;
  eventId: 'aws' | 'paytm' | 'ai-grind' | 'techpreneur';
  name: string;
  location: string;
  thumbSrc: string;
  fullSrc: string;
  width: number;
  height: number;
  objectPosition?: string;
  alt: string;
}

export const EVENT_PHOTOS: EventPhotoItem[] = [
  {
    id: 'aws-1',
    eventId: 'aws',
    name: 'Amazon AWS Hackathon',
    location: 'DTU',
    thumbSrc: '/images/events/aws-1-thumb.webp',
    fullSrc: '/images/events/aws-1-full.webp',
    width: 640,
    height: 596,
    objectPosition: 'center 25%',
    alt: 'Amazon AWS Hackathon at DTU',
  },
  {
    id: 'paytm-1',
    eventId: 'paytm',
    name: 'Paytm AI Hackathon',
    location: 'Paytm Office, Noida',
    thumbSrc: '/images/events/paytm-1-thumb.webp',
    fullSrc: '/images/events/paytm-1-full.webp',
    width: 640,
    height: 853,
    objectPosition: 'center 22%',
    alt: 'Paytm AI Hackathon at Paytm Office, Noida',
  },
  {
    id: 'ai-grind-1',
    eventId: 'ai-grind',
    name: 'Delhi AI Grind',
    location: 'GGSIPU',
    thumbSrc: '/images/events/ai-grind-1-thumb.webp',
    fullSrc: '/images/events/ai-grind-1-full.webp',
    width: 640,
    height: 360,
    objectPosition: 'center center',
    alt: 'Delhi AI Grind at GGSIPU',
  },
  {
    id: 'amity-1',
    eventId: 'techpreneur',
    name: 'Techpreneur 2025',
    location: 'Amity Noida',
    thumbSrc: '/images/events/amity-1-thumb.webp',
    fullSrc: '/images/events/amity-1-full.webp',
    width: 640,
    height: 471,
    objectPosition: 'center 25%',
    alt: 'Techpreneur 2025 at Amity Noida',
  },
  {
    id: 'aws-2',
    eventId: 'aws',
    name: 'Amazon AWS Hackathon',
    location: 'DTU',
    thumbSrc: '/images/events/aws-2-thumb.webp',
    fullSrc: '/images/events/aws-2-full.webp',
    width: 640,
    height: 360,
    objectPosition: 'center 25%',
    alt: 'Amazon AWS Hackathon team moment at DTU',
  },
  {
    id: 'paytm-2',
    eventId: 'paytm',
    name: 'Paytm AI Hackathon',
    location: 'Paytm Office, Noida',
    thumbSrc: '/images/events/paytm-2-thumb.webp',
    fullSrc: '/images/events/paytm-2-full.webp',
    width: 640,
    height: 360,
    objectPosition: 'center 25%',
    alt: 'Paytm AI Hackathon event at Paytm Office, Noida',
  },
  {
    id: 'ai-grind-2',
    eventId: 'ai-grind',
    name: 'Delhi AI Grind',
    location: 'GGSIPU',
    thumbSrc: '/images/events/ai-grind-2-thumb.webp',
    fullSrc: '/images/events/ai-grind-2-full.webp',
    width: 640,
    height: 396,
    objectPosition: 'center 25%',
    alt: 'Delhi AI Grind presentation at GGSIPU',
  },
];
