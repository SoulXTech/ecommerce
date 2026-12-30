import type { SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement>;

function baseIconProps(props: IconProps): SVGProps<SVGSVGElement> {
  return {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    ...props,
  };
}

export function BasketIcon(props: IconProps) {
  return (
    <svg {...baseIconProps(props)}>
      <path d="M5 10h14l-1.5 9.5a2 2 0 0 1-2 1.5H8.5a2 2 0 0 1-2-1.5L5 10Z" />
      <path d="M8.5 10 10.5 4.5" />
      <path d="M15.5 10 13.5 4.5" />
      <path d="M3.5 10h17" />
      <path d="M10 14v3.5" />
      <path d="M14 14v3.5" />
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg {...baseIconProps(props)}>
      <circle cx={11} cy={11} r={6.5} />
      <path d="m20 20-4.2-4.2" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...baseIconProps(props)}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg {...baseIconProps(props)}>
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...baseIconProps(props)}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h12" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...baseIconProps(props)}>
      <path d="M6 6 18 18" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...baseIconProps(props)}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export function MinusIcon(props: IconProps) {
  return (
    <svg {...baseIconProps(props)}>
      <path d="M6 12h12" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg {...baseIconProps(props)}>
      <path d="M12 6v12" />
      <path d="M6 12h12" />
    </svg>
  );
}

export function TrashIcon(props: IconProps) {
  return (
    <svg {...baseIconProps(props)}>
      <path d="M4.5 7h15" />
      <path d="M9.5 7V4.75a.75.75 0 0 1 .75-.75h3.5a.75.75 0 0 1 .75.75V7" />
      <path d="M6.5 7 7.4 19a1.5 1.5 0 0 0 1.5 1.4h6.2a1.5 1.5 0 0 0 1.5-1.4L17.5 7" />
      <path d="M10.25 11.25v5" />
      <path d="M13.75 11.25v5" />
    </svg>
  );
}

export function SparkIcon(props: IconProps) {
  return (
    <svg {...baseIconProps(props)}>
      <path d="M12 3.5c.8 4.6 3.9 7.7 8.5 8.5-4.6.8-7.7 3.9-8.5 8.5-.8-4.6-3.9-7.7-8.5-8.5 4.6-.8 7.7-3.9 8.5-8.5Z" />
    </svg>
  );
}

export function SortIcon(props: IconProps) {
  return (
    <svg {...baseIconProps(props)}>
      <path d="M7 5v14" />
      <path d="m3.75 8.25 3.25-3.25 3.25 3.25" />
      <path d="M17 19V5" />
      <path d="m13.75 15.75 3.25 3.25 3.25-3.25" />
    </svg>
  );
}
