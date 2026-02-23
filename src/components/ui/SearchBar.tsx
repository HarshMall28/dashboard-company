"use client";

import React from "react";

interface SearchBarProps {
  placeholder?: string;
}

export const SearchBar = ({
  placeholder = "Search assets...",
}: SearchBarProps) => {
  return (
    <div className="relative w-full max-w-md group">
      {/* Search Icon */}
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <span className="text-slate-400 group-focus-within:text-blue-500 transition-colors">
          🔍
        </span>
      </div>

      <input
        type="text"
        className="block w-full pl-10 pr-12 py-2.5 border border-slate-200 rounded-xl bg-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
        placeholder={placeholder}
      />

      {/* Keyboard Shortcut Hint (Interview-ready detail) */}
      <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
        <kbd className="hidden sm:inline-block px-1.5 py-0.5 border border-slate-200 rounded bg-slate-50 text-[10px] font-medium text-slate-400">
          CMD + K
        </kbd>
      </div>
    </div>
  );
};
