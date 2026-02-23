import { Machine } from "@/hooks/useFleetActions";

export const getFleetAnalytics = (machines: Machine[]) => {
  const total = machines.length;

  const activeJobs = machines.filter(
    (m) => m.status === "in-use",
  ).length;
  const inMaintenance = machines.filter(
    (m) => m.status === "maintenance",
  ).length;

  // Health: 100% minus the average wear.
  // We calculate (current / max) to see how close it is to service.
  const totalWear = machines.reduce(
    (acc, m) => acc + m.currentHours / m.maxHours,
    0,
  );
  const healthScore =
    total > 0 ? Math.round((1 - totalWear / total) * 100) : 100;

  const criticalIssues = machines.filter(
    (m) => m.currentHours / m.maxHours >= 0.9,
  ).length;

  return {
    activeJobs: activeJobs.toString(),
    inMaintenance: inMaintenance.toString(),
    fleetHealth: `${healthScore}%`,
    criticalIssues: criticalIssues.toString(),
  };
};
