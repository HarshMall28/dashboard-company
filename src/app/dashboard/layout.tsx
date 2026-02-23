"use client";
import React, { useState } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Overview");

  const navItems = ["Overview", "Machinery", "Clients", "Logs"];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Sidebar */}
      <aside
        className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-300
        lg:translate-x-0 lg:static 
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div className="p-6 text-xl font-bold tracking-tight text-blue-600">
          ECO LASER
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 px-4 space-y-1">
          <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
            Menu
          </p>
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => {
                setActiveTab(item);
                setSidebarOpen(false);
              }}
              className={`w-full text-left px-4 py-2 rounded-lg transition-all font-medium text-sm ${
                activeTab === item
                  ? "bg-blue-50 text-blue-600 shadow-sm"
                  : "hover:bg-slate-50 text-slate-600"
              }`}
            >
              {item}
            </button>
          ))}

          {/* QUICK ACTIONS SECTION */}
          <div className="mt-8">
            <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
              Quick Actions
            </p>
            <div className="space-y-2 px-2">
              <button
                onClick={() =>
                  alert("Opening 'Add New Asset' Modal...")
                }
                className="w-full flex items-center gap-3 px-3 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-100"
              >
                <span className="text-base">+</span> New Deployment
              </button>

              <button
                onClick={() => alert("Opening Support Ticket...")}
                className="w-full flex items-center gap-3 px-3 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all"
              >
                <span className="text-base">🎫</span> Log Issue
              </button>
            </div>
          </div>
        </nav>

        {/* User Profile Mini-Card at bottom */}
        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300" />
            <div>
              <p className="text-xs font-bold text-slate-900">
                Admin User
              </p>
              <p className="text-[10px] text-slate-500">
                Ireland Branch
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area remains the same... */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-6 sticky top-0 z-10 lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 text-xl"
          >
            ☰
          </button>
          <h1 className="font-semibold text-lg">{activeTab}</h1>
          <div className="w-8 h-8 rounded-full bg-slate-200" />
        </header>
        <main className="p-4 md:p-8 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
