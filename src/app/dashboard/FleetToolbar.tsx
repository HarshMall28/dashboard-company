"use client";

import React from "react";

interface FleetToolbarProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  activeBranch: "All" | "Ireland" | "Spain";
  onBranchChange: (branch: "All" | "Ireland" | "Spain") => void;
  isSearching?: boolean; // New prop for debounce feedback
}

export const FleetToolbar = ({
  searchQuery,
  onSearchChange,
  activeBranch,
  onBranchChange,
  isSearching = false,
}: FleetToolbarProps) => {
  const branches: ("All" | "Ireland" | "Spain")[] = [
    "All",
    "Ireland",
    "Spain",
  ];

  return (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-6">
      {/* 1. Search Input with Debounce Indicator */}
      <div className="relative w-full lg:max-w-md group">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
          {isSearching ? (
            <div className="h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          ) : (
            "🔍"
          )}
        </span>

        <input
          type="text"
          placeholder="Search by name, ID, or client..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-11 pr-10 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 transition-all text-slate-900 dark:text-white"
        />

        {/* Clear Button - appears when there is text */}
        {searchQuery && !isSearching && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
          >
            ✕
          </button>
        )}
      </div>

      {/* 2. Branch Toggle & Sort */}
      <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
        <div className="flex p-1 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
          {branches.map((branch) => (
            <button
              key={branch}
              onClick={() => onBranchChange(branch)}
              className={`px-5 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
                activeBranch === branch
                  ? "bg-white dark:bg-slate-800 text-blue-600 shadow-sm ring-1 ring-black/5"
                  : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              }`}
            >
              {branch}
            </button>
          ))}
        </div>

        <button className="flex items-center gap-2 px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all active:scale-95">
          <span>📉</span> Sort: Hours
        </button>
      </div>
    </div>
  );
};
