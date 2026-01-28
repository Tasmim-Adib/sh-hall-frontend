"use client";

import { useState, useEffect } from "react";
import { API_PATH } from "../config";

// Type definitions (optional)
type SectorDistribution = {
  sector_name: string;
  sector_budget: number;
  sector_collection: number;
};

type Sector = {
  id: number;
  name: string;
  description?: string;
  category?: string;
  picture?: { url: string; filename: string };
  budget?: number;
  fund: number;
  created_at: string;
  updated_at: string;
  created_by: string;
  updated_by: string;
};

type Donation = {
  id: number;
  donor_name?: string;
  donor_info: any;
  description?: string;
  amount: number;
  sector_id?: number;
  sector_name?: string;
  created_at: string;
  updated_at: string;
  created_by: string;
  updated_by: string;
};

type DonationTrends = {
  month_name: string;
  amount: number;
};

type DashboardData = {
  total_donations: number;
  donation_counts: number;
  total_donors: number;
  active_sectors: number;
  this_month_collection: number;
  sector_distributions: SectorDistribution[];
  active_campaigns: Sector[];
  recent_donations: Donation[];
  total_budget: number;
  total_amount: number
};

// Custom hook to fetch dashboard data
export const DashboardData = () => {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await fetch(`${API_PATH}/dashboard`);
        if (!res.ok) throw new Error("Failed to fetch dashboard data");
        const data: DashboardData = await res.json();
        setDashboard(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchDashboard();
  }, []);

  return dashboard;
};
