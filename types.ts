export interface PricingTier {
  name: string;
  originalPrice: number;
  discountedPrice: number;
  duration: string;
  features: string[];
  isRecommended?: boolean;
  colorTheme: 'blue' | 'purple' | 'slate';
}

export interface EnrollmentFormData {
  fullName: string;
  phone: string;
  batch: string;
  message: string;
}

export const REFERRAL_CODE = "VEDANT18";
export const PHONE_NUMBER = "919818429326"; // No + or spaces for WA links
export const DISPLAY_PHONE = "+91 9818429326";