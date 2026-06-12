import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "text" | "dark";
  className?: string;
}

export default function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseStyle =
    "inline-flex items-center justify-center font-sans font-bold text-sm px-6 py-3 rounded-full transition-all duration-200 cursor-pointer active:scale-95";

  const variantStyles = {
    primary:
      "bg-accent-yellow text-text-dark hover:bg-accent-yellow-hover shadow-sm",
    secondary:
      "bg-white text-text-dark border border-neutral-200 hover:bg-neutral-50 shadow-xs",
    outline:
      "bg-transparent text-text-dark border-2 border-text-dark hover:bg-text-dark hover:text-white",
    text:
      "bg-transparent text-text-dark/85 hover:text-accent-yellow p-2",
    dark:
      "bg-text-dark text-white hover:bg-neutral-800 shadow-sm",
  };

  return (
    <button
      className={`${baseStyle} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
