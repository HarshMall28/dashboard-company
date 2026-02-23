import { useState, useMemo, useEffect } from "react";

export const useFleetFilters = (fleet: any[]) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [activeBranch, setActiveBranch] = useState<
    "All" | "Ireland" | "Spain"
  >("All");

  // Debounce Logic
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(handler);
  }, [searchQuery]);

  // PIPELINE 1: Filter only by Branch
  // Use this for your StatCards so they reflect the region's health regardless of search
  const branchFilteredFleet = useMemo(() => {
    return fleet.filter(
      (m) => activeBranch === "All" || m.branch === activeBranch,
    );
  }, [fleet, activeBranch]);

  // PIPELINE 2: Filter by Branch AND Search Query
  // Use this for your main Grid view
  const filteredFleet = useMemo(() => {
    const query = debouncedQuery.toLowerCase();

    // We filter the already branch-filtered list for efficiency
    return branchFilteredFleet.filter((m) => {
      const matchesSearch =
        m.name.toLowerCase().includes(query) ||
        m.id.toLowerCase().includes(query) ||
        m.currentClient?.toLowerCase().includes(query) ||
        false;

      return matchesSearch;
    });
  }, [branchFilteredFleet, debouncedQuery]);

  return {
    searchQuery,
    setSearchQuery,
    activeBranch,
    setActiveBranch,
    filteredFleet, // Map this to your MachineCards
    branchFilteredFleet, // Pass this to your Analytics/StatCards
    isSearching: searchQuery !== debouncedQuery,
  };
};
