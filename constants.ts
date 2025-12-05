import { PricingTier } from './types';

export const BATCHES: PricingTier[] = [
  {
    name: "ALPHA Batch",
    originalPrice: 2500,
    discountedPrice: 2500,
    duration: "25 Days",
    features: [
      "Vocabulary Enhancement",
      "Accent Training",
      "Fluency Development",
      "Dedicated Practice Partner"
    ],
    colorTheme: 'slate'
  },
  {
    name: "BRAVO Batch",
    originalPrice: 3500,
    discountedPrice: 3500,
    duration: "35 Days",
    isRecommended: true,
    features: [
      "All Alpha perks included",
      "Extra 10+ Days of Training",
      "Weekly Tests to check growth",
      "24/7 Text Support for Doubts"
    ],
    colorTheme: 'blue'
  }
];

export const INSTRUCTOR_STATS = [
  {
    icon: "award",
    title: "Ex–British Council",
    subtitle: "Assistant Professor"
  },
  {
    icon: "mic",
    title: "Delhi Speech Awardee",
    subtitle: "English Speech Competition"
  }
];