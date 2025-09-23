// src/components/ui/table.tsx
import { ReactNode } from "react";

export function Table({ children }: { children: ReactNode }) {
  return <table className="w-full border-collapse">{children}</table>;
}

export function TableHeader({ children }: { children: ReactNode }) {
  return <thead className="bg-gray-100 dark:bg-gray-700">{children}</thead>;
}

export function TableRow({ children }: { children: ReactNode }) {
  return <tr className="border-b dark:border-gray-700">{children}</tr>;
}

export function TableHead({ children }: { children: ReactNode }) {
  return <th className="px-4 py-2 text-left font-medium">{children}</th>;
}

export function TableBody({ children }: { children: ReactNode }) {
  return <tbody>{children}</tbody>;
}

export function TableCell({ children }: { children: ReactNode }) {
  return <td className="px-4 py-2">{children}</td>;
}
