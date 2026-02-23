"use client";

import React from "react";

interface MachineCardProps {
  id: string; // Added ID for clarity
  name: string;
  currentHours: number;
  maxHours: number;
  status: "ready" | "maintenance" | "in-use";
  branch: "Ireland" | "Spain";
  currentClient?: string; // New field
}

export const MachineCard = ({
  name,
  currentHours,
  maxHours,
  status,
  branch,
  currentClient,
}: MachineCardProps) => {
  const usagePercentage = Math.min(
    (currentHours / maxHours) * 100,
    100,
  );

  let healthColor = "bg-emerald-500";
  if (usagePercentage > 90) healthColor = "bg-rose-500";
  else if (usagePercentage > 70) healthColor = "bg-amber-500";

  const statusStyles = {
    ready:
      "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    maintenance:
      "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    "in-use":
      "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  };

  return (
    <div className="group bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col h-full">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
            {name}
          </h3>
          <div className="flex flex-col gap-1 mt-1">
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              {branch} Branch
            </p>
            {/* New Client Display */}
            {status === "in-use" && currentClient && (
              <p className="text-[11px] font-bold text-blue-600 flex items-center gap-1">
                <span>📍</span> {currentClient}
              </p>
            )}
          </div>
        </div>
        <span
          className={`text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-tight ${statusStyles[status]}`}
        >
          {status.replace("-", " ")}
        </span>
      </div>

      <div className="space-y-3 flex-1">
        <div className="flex justify-between items-end">
          <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            Usage to Service
          </span>
          <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
            {currentHours}{" "}
            <span className="text-slate-400 font-normal">
              / {maxHours}h
            </span>
          </span>
        </div>

        <div className="relative w-full h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-700 ease-out ${healthColor}`}
            style={{ width: `${usagePercentage}%` }}
          />
        </div>

        <div className="h-5">
          {usagePercentage > 90 ? (
            <p className="text-[11px] text-rose-500 font-bold animate-pulse">
              ⚠️ IMMEDIATE SERVICE REQUIRED
            </p>
          ) : (
            <p className="text-[11px] text-slate-400 font-medium">
              System nominal
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-50 dark:border-slate-700/50">
        <button className="w-full py-2.5 bg-slate-50 text-slate-600 border border-slate-200 rounded-xl text-xs font-bold hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all active:scale-[0.98]">
          Manage Asset & Logs
        </button>
      </div>
    </div>
  );
};
