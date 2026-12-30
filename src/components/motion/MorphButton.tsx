"use client";

import type { MorphButtonProps } from "@/types/components";

const VARIANT_CLASSES: Record<
  NonNullable<MorphButtonProps["variant"]>,
  string
> = {
  ink: "bg-[#3B2A33] text-[#F7F3F8] hover:bg-[#6B3F5C]",
  milk: "bg-[#F7F3F8] text-[#3B2A33] hover:bg-[#EFE8F1]",
  butter: "bg-[#F3D98B] text-[#3B2A33] hover:bg-[#EED076]",
  sky: "bg-[#B8D4E3] text-[#3B2A33] hover:bg-[#A6C8DC]",
  apricot: "bg-[#F2B28C] text-[#3B2A33] hover:bg-[#EDA277]",
  pistachio: "bg-[#C9D6A3] text-[#3B2A33] hover:bg-[#BCCB90]",
  outline:
    "bg-transparent text-[#3B2A33] border-[1.5px] border-[#3B2A33] hover:bg-[#3B2A33] hover:text-[#F7F3F8]",
};

export function MorphButton({
  variant = "ink",
  className = "",
  children,
  ...props
}: MorphButtonProps) {
  return (
    <button
      {...props}
      className={`btn-morph ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
