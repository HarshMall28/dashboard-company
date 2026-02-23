"use client";

import React, { useState, useMemo } from "react";
import { StatCard } from "@/components/ui/StatCard";
import { MachineCard } from "@/features/machinery/MachineCard";
import { ConflictAlert } from "@/components/ui/Alert";
import { DetailsDrawer } from "@/components/ui/DetailsDrawer";
import { Ship, Wrench, Activity, AlertCircle } from "lucide-react";
import { getFleetAnalytics } from "@/utils/fleetSelectors";

import { useFleetActions, Machine } from "@/hooks/useFleetActions";
import { useFleetFilters } from "@/hooks/useFleetFilters";
import { FleetToolbar } from "@/app/dashboard/FleetToolbar";

const INITIAL_FLEET_DATA: Machine[] = [
  {
    id: "M-102",
    name: "Laser-X 400",
    currentHours: 485,
    maxHours: 500,
    status: "ready",
    branch: "Ireland",
  },
  {
    id: "M-105",
    name: "Hull-Cleaner Prime",
    currentHours: 210,
    maxHours: 500,
    status: "in-use",
    branch: "Spain",
    currentClient: "Navantia Shipyards",
  },
  {
    id: "M-110",
    name: "Deep-Scan Alpha",
    currentHours: 0,
    maxHours: 500,
    status: "maintenance",
    branch: "Ireland",
  },
];

export default function DashboardHome() {
  const { fleet, updateHours, updateStatus, assignClient } =
    useFleetActions(INITIAL_FLEET_DATA);

  const [selectedMachineId, setSelectedMachineId] = useState<
    string | null
  >(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Filter & Search Logic
  const {
    searchQuery,
    setSearchQuery,
    activeBranch,
    setActiveBranch,
    filteredFleet,
    branchFilteredFleet,
    isSearching,
  } = useFleetFilters(fleet);

  // Calculate live metrics based on currently filtered fleet
  const stats = useMemo(
    () => getFleetAnalytics(branchFilteredFleet),
    [branchFilteredFleet],
  );

  // Identify high-risk machine (In-use and > 90% service life)
  const conflictedMachine = useMemo(
    () =>
      fleet.find(
        (m) =>
          m.status === "in-use" && m.currentHours / m.maxHours >= 0.9,
      ),
    [fleet],
  );

  const selectedMachine = useMemo(
    () => fleet.find((m) => m.id === selectedMachineId),
    [fleet, selectedMachineId],
  );

  const handleOpenDetails = (machine: Machine) => {
    setSelectedMachineId(machine.id);
    setIsDrawerOpen(true);
  };

  /**
   * Automates the lookup process by injecting the ID into the search bar.
   * This is a "Deep Link" pattern to help users act on alerts faster.
   */
  const handleResolveConflict = (id: string) => {
    setActiveBranch("All"); // Reset branch to ensure the machine isn't hidden
    setSearchQuery(id); // Trigger the search input
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12 px-4 md:px-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Operations Hub
          </h1>
          <p className="text-slate-500 mt-1">
            System overview and asset performance tracking.
          </p>
        </div>
        <button className="bg-white text-slate-900 border border-slate-200 px-6 py-2.5 rounded-xl font-semibold hover:bg-slate-50 transition-colors text-sm shadow-sm">
          Export CSV
        </button>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Active Jobs"
          value={stats.activeJobs}
          icon={<Ship size={22} strokeWidth={2.5} />}
          color="blue"
        />
        <StatCard
          label="Maintenance"
          value={stats.inMaintenance}
          icon={<Wrench size={22} strokeWidth={2.5} />}
          color="amber"
        />
        <StatCard
          label="Fleet Health"
          value={stats.fleetHealth}
          icon={<Activity size={22} strokeWidth={2.5} />}
          color="green"
        />
        <StatCard
          label="Critical Issues"
          value={stats.criticalIssues}
          icon={<AlertCircle size={22} strokeWidth={2.5} />}
          color="red"
        />
      </div>

      {/* Dynamic Conflict Alert */}
      {conflictedMachine ? (
        <ConflictAlert
          title="Action Required: Service Overdue"
          message={`Machine ${conflictedMachine.id} is approaching its 500h limit but is currently at ${conflictedMachine.currentClient}.`}
          actionLabel="Locate Asset"
          onAction={() => handleResolveConflict(conflictedMachine.id)}
        />
      ) : (
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-600 text-sm font-medium">
          All high-usage assets are currently idle or scheduled for
          maintenance.
        </div>
      )}

      <FleetToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeBranch={activeBranch}
        onBranchChange={setActiveBranch}
        isSearching={isSearching}
      />

      <section>
        <div className="flex items-center justify-between mb-6 px-1">
          <h2 className="text-lg font-bold text-slate-800">
            Priority Assets
            <span className="ml-2 text-xs font-medium text-slate-400">
              ({filteredFleet.length})
            </span>
          </h2>
        </div>

        {/* Grid View */}
        {filteredFleet.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFleet.map((machine) => (
              <div
                key={machine.id}
                onClick={() => handleOpenDetails(machine)}
                className="cursor-pointer"
              >
                <MachineCard {...machine} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
            <p className="text-slate-500 font-medium">
              No assets found matching your criteria.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveBranch("All");
              }}
              className="mt-4 text-blue-600 text-sm font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>

      <DetailsDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        machine={selectedMachine}
        onUpdateHours={updateHours}
        onUpdateStatus={updateStatus}
        onAssignClient={assignClient}
      />
    </div>
  );
}
