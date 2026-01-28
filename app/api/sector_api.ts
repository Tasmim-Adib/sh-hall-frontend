// api.ts

import { API_PATH } from "../config";

export type CategorySummary = {
  category: string;
  sector_count: number;
  budget: number;
  fund: number;
};

export type SectorDetails = {
  id: number;
  name: string;
  description: string;
  budget: number;
  fund: number;
  picture_url?: any;
  category: string;
  donors: number;
};

export type SectorResponse = {
  category_summary_dashboard: CategorySummary[];
  sector_summary_dashboard: SectorDetails[];
};
// adjust path if needed

export const fetchSectorDashboard = async (): Promise<SectorResponse> => {
  const res = await fetch(`${API_PATH}/sectors-dashboard`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store", // ensures fresh data (important for dashboards)
  });

  if (!res.ok) {
    throw new Error("Failed to fetch sector dashboard data");
  }

  return res.json();
};

export type sectors = {
  id: number;
  name: string;
  description: string;
  budget: number;
  fund: number;
  picture_url?: any;
  category: string;
}

export const fetchSectors = async (): Promise<sectors[]> => {
  const res = await fetch(`${API_PATH}/sectors`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store", // ensures fresh data
  });

  if (!res.ok) {
    throw new Error("Failed to fetch sectors data");
  }

  return res.json();
}