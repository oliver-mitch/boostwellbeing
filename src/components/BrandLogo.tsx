import Image from 'next/image';

interface BrandLogoProps {
  /** Positive = ocean wordmark, for light backgrounds. Negative = white wordmark, for dark/ocean backgrounds. */
  variant?: 'positive' | 'negative';
  className?: string;
  priority?: boolean;
}

const SRC = {
  positive: '/brand/logo-horizontal-positive.svg',
  negative: '/brand/logo-horizontal-negative.svg',
};

// Intrinsic size matches the source SVG's viewBox aspect ratio (1614.9 x 536.6, ~3.01:1).
// Display size is controlled via `className` (e.g. "h-9 w-auto") — these are just
// the ratio Next.js uses to reserve layout space.
const INTRINSIC_WIDTH = 301;
const INTRINSIC_HEIGHT = 100;

/**
 * The BoostWellbeing horizontal logo lock-up (brandmark + wordmark).
 * Always render this as artwork — never recreate the wordmark with text/CSS.
 */
export function BrandLogo({ variant = 'positive', className = 'h-9 w-auto', priority }: BrandLogoProps) {
  return (
    <Image
      src={SRC[variant]}
      alt="BoostWellbeing"
      width={INTRINSIC_WIDTH}
      height={INTRINSIC_HEIGHT}
      className={className}
      priority={priority}
    />
  );
}

export default BrandLogo;
