import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export default function Card({
  children,
  className = "",
  hoverable = true,
}: CardProps) {
  const baseStyle =
    "bg-white border border-neutral-100 rounded-3xl p-6 shadow-soft transition-all duration-300";
  const hoverStyle = hoverable
    ? "hover:-translate-y-1 hover:shadow-medium"
    : "";

  return (
    <div className={`${baseStyle} ${hoverStyle} ${className}`}>
      {children}
    </div>
  );
}
