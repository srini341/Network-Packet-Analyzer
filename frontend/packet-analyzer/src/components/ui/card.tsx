// src/components/ui/card.tsx
import { ReactNode } from "react";

export function Card({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl shadow-md bg-white dark:bg-gray-800">{children}</div>;
}

export function CardHeader({ children }: { children: ReactNode }) {
  return <div className="p-4 border-b dark:border-gray-700">{children}</div>;
}

export function CardTitle({ children }: { children: ReactNode }) {
  return <h2 className="text-lg font-semibold">{children}</h2>;
}

export function CardContent({ children }: { children: ReactNode }) {
  return <div className="p-4">{children}</div>;
}
