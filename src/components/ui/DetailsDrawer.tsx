"use client";

import React, { useState, useEffect } from "react";

export const DetailsDrawer = ({
  isOpen,
  onClose,
  machine,
  onUpdateHours,
  onUpdateStatus,
  onAssignClient,
}: any) => {
  const [addedHours, setAddedHours] = useState<string>("");
  const [clientName, setClientName] = useState<string>("");

  useEffect(() => {
    setAddedHours("");
    setClientName("");
  }, [isOpen]);

  if (!machine) return null;

  const isMaintenance = machine.status === "maintenance";
  const isInUse = machine.status === "in-use";
  const isReady = machine.status === "ready";

  const inputVal = Number(addedHours);
  const potentialTotal = machine.currentHours + inputVal;
  const isOverLimit = potentialTotal > machine.maxHours;
  const isNegative = inputVal < 0;

  // Handler for releasing the machine with a prompt
  const handleReleaseMachine = () => {
    const confirmRelease = window.confirm(
      `Are you sure you want to end the task for ${machine.currentClient}? This will make the machine available for a new assignment.`,
    );
    if (confirmRelease) {
      onUpdateStatus(machine.id, "ready");
      onClose();
    }
  };

  return (
    <>
      <div
        className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60] transition-opacity ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={onClose}
      />

      <div
        className={`fixed inset-y-0 right-0 w-full max-w-md bg-white z-[70] transform transition-transform duration-300 shadow-2xl ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="p-8 border-b border-slate-50 flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                Manage Asset
              </h2>
              <p className="text-xs font-mono text-slate-400 mt-1 uppercase">
                {machine.id}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 text-xl"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-10">
            {/* SECTION 1: USAGE LOGGING (Moved to Top) */}
            <section
              className={`space-y-4 transition-opacity ${!isInUse ? "opacity-40" : "opacity-100"}`}
            >
              <div className="flex justify-between items-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Usage Logging
                </p>
                <span className="text-[10px] font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                  Current: {machine.currentHours}h
                </span>
              </div>

              {!isInUse && !isMaintenance && (
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
                  <p className="text-[10px] text-blue-700 font-bold italic">
                    Assign a client below to start logging hours.
                  </p>
                </div>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onUpdateHours(machine.id, potentialTotal);
                  onClose();
                }}
                className="space-y-4"
              >
                <div className="relative">
                  <input
                    type="number"
                    value={addedHours}
                    disabled={!isInUse}
                    onChange={(e) => setAddedHours(e.target.value)}
                    placeholder={
                      isInUse
                        ? "Enter hours worked..."
                        : "Locked - Not In Use"
                    }
                    className={`w-full p-4 bg-white border rounded-xl outline-none transition-all ${isOverLimit || isNegative ? "border-rose-300 bg-rose-50/30" : "border-slate-200 focus:border-blue-500"}`}
                  />
                  <div className="absolute right-4 top-4 text-slate-300 font-medium text-sm">
                    hrs
                  </div>
                </div>
                <button
                  disabled={
                    !isInUse ||
                    !addedHours ||
                    isOverLimit ||
                    isNegative
                  }
                  className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-blue-100 disabled:bg-slate-100 disabled:text-slate-400 transition-all active:scale-[0.98]"
                >
                  Update Meter Log
                </button>
              </form>
            </section>

            {/* SECTION 2: DEPLOYMENT / CLIENT (Middle) */}
            <section className="space-y-4 pt-8 border-t border-slate-100">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Client Deployment
              </p>

              {isInUse ? (
                <div className="p-5 bg-slate-900 rounded-2xl text-white">
                  <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">
                    Active Assignment
                  </p>
                  <h4 className="text-xl font-bold mt-1">
                    {machine.currentClient}
                  </h4>
                  <button
                    onClick={handleReleaseMachine}
                    className="w-full mt-5 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/10 rounded-xl text-xs font-bold transition-all"
                  >
                    🏁 Finish Job & Release Machine
                  </button>
                </div>
              ) : isReady ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Search Client or Enter New..."
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500 transition-all"
                  />
                  <button
                    disabled={!clientName}
                    onClick={() => {
                      onAssignClient(machine.id, clientName);
                      onClose();
                    }}
                    className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-xs hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-400 transition-all"
                  >
                    🚀 Deploy to Client
                  </button>
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic">
                  Deployment locked during maintenance.
                </p>
              )}
            </section>

            {/* SECTION 3: MAINTENANCE (Moved to Bottom) */}
            <section className="space-y-4 pt-8 border-t border-slate-100 pb-10">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Service & Health
              </p>
              {isMaintenance ? (
                <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl">
                  <div className="flex items-center gap-2 mb-2 text-amber-800">
                    <span className="text-lg">🛠️</span>
                    <p className="text-sm font-bold">
                      Currently Under Service
                    </p>
                  </div>
                  <p className="text-xs text-amber-700 mb-4 leading-relaxed">
                    System is undergoing maintenance. Completing
                    service will reset the hour meter.
                  </p>
                  <button
                    onClick={() => {
                      onUpdateStatus(machine.id, "ready");
                      onClose();
                    }}
                    className="w-full py-3 bg-white border border-amber-300 text-amber-800 rounded-xl text-xs font-bold hover:bg-amber-100 transition-all"
                  >
                    ✅ Certification Complete (Reset 0h)
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    onUpdateStatus(machine.id, "maintenance");
                    onClose();
                  }}
                  className="w-full py-3 bg-white text-rose-600 border border-rose-100 rounded-xl text-xs font-bold hover:bg-rose-50 hover:border-rose-200 transition-all"
                >
                  🔧 Move to Maintenance
                </button>
              )}
            </section>
          </div>
        </div>
      </div>
    </>
  );
};
