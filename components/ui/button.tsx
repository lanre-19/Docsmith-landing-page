import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "quiet";
  size?: "default" | "small";
};

const variants = {
  primary:
    "bg-[#212121] text-white hover:bg-[#3a3a3a] focus-visible:ring-[#46a39a]",
  secondary:
    "border border-[#d9d9d5] bg-white text-[#212121] hover:border-[#bcbcb7] hover:bg-[#fbfbfa]",
  quiet: "text-[#565656] hover:text-[#212121]",
};

const sizes = {
  default: "h-11 px-5 text-sm",
  small: "h-9 px-3.5 text-[0.8125rem]",
};

export function Button({ className, variant = "primary", size = "default", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
