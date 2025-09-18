import React from "react";

export function Badge({ children, color = "gray" }: { children: React.ReactNode; color?: "gray" | "blue" | "green" | "yellow" | "red" }) {
  const colorMap = {
    gray: "bg-gray-100 text-gray-700",
    blue: "bg-blue-50 text-blue-700",
    green: "bg-green-50 text-green-700",
    yellow: "bg-yellow-50 text-yellow-700",
    red: "bg-red-50 text-red-700",
  } as const;
  return <span className={`inline-flex items-center h-6 px-2 rounded-md text-xs font-medium ${colorMap[color]}`}>{children}</span>;
}

