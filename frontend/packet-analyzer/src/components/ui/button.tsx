// src/components/ui/button.tsx
import { ReactNode } from "react";

export function Button({
  children,
  onClick,
  variant = "default",
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "default" | "ghost";
  className?: string;
}) {
  const base =
    "px-4 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2";
  const styles =
    variant === "ghost"
      ? "bg-transparent hover:bg-gray-100 dark:hover:bg-gray-700"
      : "bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600";

  return (
    <button onClick={onClick} className={`${base} ${styles} ${className}`}>
      {children}
    </button>
  );
}
