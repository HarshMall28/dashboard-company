import { useState } from "react";

export interface Machine {
  id: string;
  name: string;
  currentHours: number;
  maxHours: number;
  status: "ready" | "maintenance" | "in-use";
  branch: "Ireland" | "Spain";
  currentClient?: string;
}

export const useFleetActions = (initialData: Machine[]) => {
  const [fleet, setFleet] = useState<Machine[]>(initialData);

  const updateHours = (id: string, newTotal: number) => {
    setFleet((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, currentHours: newTotal } : m,
      ),
    );
  };

  const updateStatus = (id: string, newStatus: Machine["status"]) => {
    // 1. Find the machine first to check its current state
    const targetMachine = fleet.find((m) => m.id === id);

    // 2. Guard Clause: Validation happens BEFORE calling setFleet
    if (
      targetMachine?.status === "in-use" &&
      newStatus === "maintenance"
    ) {
      alert(
        "Cannot move to maintenance. Please finish the current job first.",
      );
      return; // Exit early
    }

    // 3. Pure State Update
    setFleet((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;

        const isRepairFinish =
          m.status === "maintenance" && newStatus === "ready";
        return {
          ...m,
          status: newStatus,
          currentHours: isRepairFinish ? 0 : m.currentHours,
          currentClient:
            newStatus === "ready" ? undefined : m.currentClient,
        };
      }),
    );
  };

  const assignClient = (id: string, clientName: string) => {
    setFleet((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, status: "in-use", currentClient: clientName }
          : m,
      ),
    );
  };

  return { fleet, updateHours, updateStatus, assignClient };
};
