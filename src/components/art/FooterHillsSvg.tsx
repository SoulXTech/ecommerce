export interface FooterHillsSvgProps {
  className?: string;
}

export function FooterHillsSvg({ className = "" }: FooterHillsSvgProps) {
  return (
    <svg
      viewBox="0 0 1200 220"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block w-full h-[220px] -my-px ${className}`}
    >
      <path
        d="M0 220V130C180 20 330 40 520 120S900 190 1200 40V220Z"
        fill="#F2B28C"
      />
      <path
        d="M0 220V170C240 90 420 110 640 165S1000 120 1200 110V220Z"
        fill="#E9A9AE"
      />
      <path
        d="M0 220V200C200 150 420 215 700 170S1040 190 1200 180V220Z"
        fill="#3B2A33"
      />
    </svg>
  );
}
