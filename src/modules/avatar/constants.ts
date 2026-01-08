import type { BackgroundCardData } from './types';

const DEFAULT_BACKGROUND_IDEA =
  'Animate glowing rays pulsating from behind the bottle, leaves gently swaying, and golden sparkles floating upward for a natural, radiant effect.';

const SAMPLE_BACKGROUND_IDEAS: ReadonlyArray<string> = [
  'Animate glowing rays pulsating from behind the bottle, leaves gently swaying, and golden sparkles floating upward for a natural, radiant effect.',
  'Create a serene underwater scene with soft bubbles rising and gentle light rays piercing through crystal-clear water.',
  'Design a cozy autumn setting with falling leaves, warm golden light, and a gentle breeze effect.',
  'Generate a futuristic cityscape with neon lights reflecting off wet surfaces and subtle fog rolling through.',
] as const;

const SAMPLE_IMAGES: ReadonlyArray<string> = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=300&h=400&fit=crop',
] as const;

const INITIAL_BACKGROUNDS: ReadonlyArray<BackgroundCardData> = [
  {
    id: 'bg-1',
    imageUrl: SAMPLE_IMAGES[0],
    createdAt: new Date('2024-01-15'),
    status: 'completed',
    isDefault: false,
  },
  {
    id: 'bg-2',
    imageUrl: SAMPLE_IMAGES[1],
    createdAt: new Date('2024-01-14'),
    status: 'completed',
    isDefault: true,
  },
  {
    id: 'bg-3',
    imageUrl: SAMPLE_IMAGES[2],
    createdAt: new Date('2024-01-13'),
    status: 'completed',
    isDefault: false,
  },
  {
    id: 'bg-4',
    imageUrl: SAMPLE_IMAGES[3],
    createdAt: new Date('2024-01-12'),
    status: 'completed',
    isDefault: false,
  },
  {
    id: 'bg-5',
    imageUrl: SAMPLE_IMAGES[4],
    createdAt: new Date('2024-01-11'),
    status: 'completed',
    isDefault: false,
  },
  {
    id: 'bg-6',
    imageUrl: SAMPLE_IMAGES[5],
    createdAt: new Date('2024-01-10'),
    status: 'completed',
    isDefault: false,
  },
];

const GENERATION_CREDIT_COST = 1;

export {
  DEFAULT_BACKGROUND_IDEA,
  SAMPLE_BACKGROUND_IDEAS,
  SAMPLE_IMAGES,
  INITIAL_BACKGROUNDS,
  GENERATION_CREDIT_COST,
};
