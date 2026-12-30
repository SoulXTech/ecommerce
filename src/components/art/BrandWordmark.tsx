export interface BrandWordmarkProps {
  className?: string;
}

export function BrandWordmark({ className = "" }: BrandWordmarkProps) {
  return (
    <div
      aria-hidden="true"
      className={`font-display text-lilac text-[clamp(2.75rem,11.5vw,12rem)] leading-[0.9] whitespace-nowrap text-center select-none ${className}`}
    >
      Ember &amp; Drift
    </div>
  );
}
