import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "yellow" | "cream" | "dark" | "white" | "red";
  className?: string;
}

export default function Badge({
  children,
  variant = "yellow",
  className = "",
}: BadgeProps) {
  const baseStyle =
    "inline-flex items-center justify-center text-xs font-bold px-3 py-1 border-2 border-ink-black rounded-full font-serif tracking-wider uppercase";

  const variantStyles = {
    yellow: "bg-accent-yellow text-ink-black",
    cream: "bg-cream text-ink-black",
    dark: "bg-ink-black text-cream",
    white: "bg-white text-ink-black",
    red: "bg-[#FF5C5C] text-ink-black",
  };

  return (
    <span className={`${baseStyle} ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  );
}
