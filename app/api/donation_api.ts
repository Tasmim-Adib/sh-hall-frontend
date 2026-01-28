import { API_PATH } from "../config"


export interface Donation {
  id: number
  donor_name: string
  donor_info: any
  description: string
  amount: number
  sector_id: number
  created_at: string
  updated_at: string
  created_by: string
  updated_by: string
}

export const fetchDonations = async (): Promise<Donation[]> => {
  const res = await fetch(`${API_PATH}/donations-recent`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store", // important for fresh data
  })

  if (!res.ok) {
    throw new Error("Failed to fetch donations")
  }

  return res.json()
}
