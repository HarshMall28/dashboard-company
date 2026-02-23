"use client";

import React, { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode; // Changed from string to ReactNode for Lucide icons
  trend?: string;
  color?: "blue" | "red" | "green" | "amber";
}

export const StatCard = ({
  label,
  value,
  icon,
  trend,
  color = "blue",
}: StatCardProps) => {
  // Professional color mapping with subtle borders
  const theme = {
    blue: {
      icon: "text-blue-600 bg-blue-50 border-blue-100 dark:bg-blue-500/10 dark:border-blue-500/20",
      trend:
        "text-blue-700 bg-blue-50 dark:text-blue-300 dark:bg-blue-500/20",
    },
    red: {
      icon: "text-red-600 bg-red-50 border-red-100 dark:bg-red-500/10 dark:border-red-500/20",
      trend:
        "text-red-700 bg-red-50 dark:text-red-300 dark:bg-red-500/20",
    },
    green: {
      icon: "text-emerald-600 bg-emerald-50 border-emerald-100 dark:bg-emerald-500/10 dark:border-emerald-500/20",
      trend:
        "text-emerald-700 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-500/20",
    },
    amber: {
      icon: "text-amber-600 bg-amber-50 border-amber-100 dark:bg-amber-500/10 dark:border-amber-500/20",
      trend:
        "text-amber-700 bg-amber-50 dark:text-amber-300 dark:bg-amber-500/20",
    },
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex justify-between items-start">
        <div className="space-y-3">
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            {label}
          </p>
          <div className="space-y-1">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              {value}
            </h3>
            {trend && (
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter ${theme[color].trend}`}
              >
                {trend}
              </span>
            )}
          </div>
        </div>

        {/* Icon Container */}
        <div className={`p-3 rounded-xl border ${theme[color].icon}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};
