import Image from 'next/image';

interface BrandLogoProps {
  /** Positive = ocean wordmark, for light backgrounds. Negative = white wordmark, for dark/ocean backgrounds. */
  variant?: 'positive' | 'negative';
  className?: string;
  priority?: boolean;
}

const SRC = {
  positive: '/brand/logo-horizontal-positive-tight.svg',
  negative: '/brand/logo-horizontal-negative-tight.svg',
};

// Intrinsic size matches the tight-cropped SVG's viewBox aspect ratio (1233 x 216, ~5.7:1).
// The original Illustrator exports have ~60% empty canvas around the artwork, which made the
// mark render at roughly a third of the requested height — the *-tight variants fix that.
// Display size is controlled via `className` (e.g. "h-10 w-auto") — these are just
// the ratio Next.js uses to reserve layout space.
const INTRINSIC_WIDTH = 571;
const INTRINSIC_HEIGHT = 100;

/**
 * The BoostWellbeing horizontal logo lock-up (brandmark + wordmark).
 * Always render this as artwork — never recreate the wordmark with text/CSS.
 */
export function BrandLogo({ variant = 'positive', className = 'h-10 w-auto', priority }: BrandLogoProps) {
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
