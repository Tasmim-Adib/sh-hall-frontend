"use client"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { DashboardData } from "./api/dashboard_api";
import {Users, PlusCircle, Heart, CircleDollarSign, Mic, ChartColumn} from "lucide-react";
import { da } from "date-fns/locale";
import { useRouter } from "next/navigation";
export default function DashboardPage() {
  const router = useRouter();
  const dashboard = DashboardData();

  const totalBudget = dashboard?.total_budget || 0;
  const totalCollected = dashboard?.total_amount || 0;

  const percentage =
    totalBudget > 0
      ? Math.min((totalCollected / totalBudget) * 100, 100)
      : 0;
  const angle = (percentage / 100) * 360;
  const largeArcFlag = angle > 180 ? 1 : 0;

  // Convert polar to cartesian
  const polarToCartesian = (cx: number, cy: number, r: number, angleDeg: number) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  };

  const start = polarToCartesian(100, 100, 80, 0);
  const end = polarToCartesian(100, 100, 80, angle);


  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container mx-auto p-4 md:p-8 max-w-[1400px]">
        <div className="flex flex-col gap-8">
          {/* Header */}
          <header className="flex flex-wrap justify-between items-end gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight">Dashboard</h2>
              <p className="text-muted-foreground mt-2">
                Overview of donations and sector performance.
              </p>
            </div>
            <div className="flex gap-3">
              <Button className="gap-2 shadow-lg shadow-primary/30"
                onClick={() => router.push("/admin")}>
                <span className="text-lg"><PlusCircle/></span>
                New Campaign
              </Button>
              <Button className="gap-2 bg-blue-500 shadow-lg shadow-primary/30"
                onClick={() => router.push("/admin")}>
                <span className="text-lg"><PlusCircle/></span>
                New Donations
              </Button>
            </div>
          </header>

          {/* Stats Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-card p-6 rounded-xl shadow-sm border flex flex-col justify-between h-[160px]">
              <div className="flex justify-between items-start">
                <div className="p-2 bg-primary/10 rounded-lg text-primary text-2xl"><CircleDollarSign/></div>
                <span className="text-primary bg-primary/10 text-xs font-bold px-2 py-1 rounded-full">+12%</span>
              </div>
              <div>
                <p className="text-muted-foreground text-sm font-medium">Total Donations</p>
                <h3 className="text-2xl font-bold mt-1">{dashboard?.total_donations}</h3>
              </div>
            </div>

            <div className="bg-card p-6 rounded-xl shadow-sm border flex flex-col justify-between h-[160px]">
              <div className="flex justify-between items-start">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-500 text-2xl"><Users/></div>
                <span className="text-primary bg-primary/10 text-xs font-bold px-2 py-1 rounded-full">+5%</span>
              </div>
              <div>
                <p className="text-muted-foreground text-sm font-medium">Total Donors</p>
                <h3 className="text-2xl font-bold mt-1">{dashboard?.total_donors}</h3>
              </div>
            </div>

            <div className="bg-card p-6 rounded-xl shadow-sm border flex flex-col justify-between h-[160px]">
              <div className="flex justify-between items-start">
                <div className="p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg text-orange-500 text-2xl"><Heart/></div>
                <span className="text-primary bg-primary/10 text-xs font-bold px-2 py-1 rounded-full">+8%</span>
              </div>
              <div>
                <p className="text-muted-foreground text-sm font-medium">Donations Count</p>
                <h3 className="text-2xl font-bold mt-1">{dashboard?.donation_counts}</h3>
              </div>
            </div>

            <div className="bg-card p-6 rounded-xl shadow-sm border flex flex-col justify-between h-[160px]">
              <div className="flex justify-between items-start">
                <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-purple-500 text-2xl"><Mic/></div>
                <span className="text-muted-foreground text-xs font-bold px-2 py-1 rounded-full">0%</span>
              </div>
              <div>
                <p className="text-muted-foreground text-sm font-medium">Active Sectors</p>
                <h3 className="text-2xl font-bold mt-1">{dashboard?.active_sectors}</h3>
              </div>
            </div>
          </section>

          {/* Charts Section */}
          <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Line Chart */}
            <div className="bg-card p-6 rounded-xl shadow-sm border">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-lg font-bold">Fund Collection Progress</h3>
                  <p className="text-sm text-muted-foreground">Budget vs Collected</p>
                </div>
                <div className="text-right hidden sm:block">
                  <p className="text-2xl font-bold">
                    {/* Tk {dashboard?.total_collection?.toLocaleString()} */}
                    Tk {totalCollected.toLocaleString()}
                  </p>
                  <p className="text-xs text-primary font-medium">
                    {/* of Tk {dashboard?.total_budget?.toLocaleString()} */}
                    Tk {totalBudget.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex justify-center items-center h-64">
                <svg viewBox="0 0 200 200" className="w-56 h-56">
                  {/* Background circle (remaining budget) */}
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="#e4f5e9ff" /* muted gray */
                  />

                  {/* Collected portion */}
                  <path
                    d={`
                      M 100 100
                      L ${start.x} ${start.y}
                      A 80 80 0 ${largeArcFlag} 1 ${end.x} ${end.y}
                      Z
                    `}
                    fill="#22c55e" /* green */
                  />

                  {/* Center text */}
                  <text
                    x="100"
                    y="95"
                    textAnchor="middle"
                    className="fill-foreground font-bold text-xl"
                  >
                    {Math.round(percentage)}%
                  </text>
                  <text
                    x="100"
                    y="115"
                    textAnchor="middle"
                    className="fill-muted-foreground text-xs"
                  >
                    Collected
                  </text>
                </svg>
              </div>

              {/* Legend */}
              <div className="flex justify-center gap-6 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <span className="size-3 rounded-full bg-green-500" />
                  <span>Collected</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="size-3 rounded-full bg-green-100" />
                  <span>Remaining</span>
                </div>
              </div>
            </div>


            {/* Bar Chart */}
            <div className="bg-card p-6 rounded-xl shadow-sm border flex flex-col">
              <div className="mb-6">
                <h3 className="text-lg font-bold">Sector Distribution</h3>
                <p className="text-sm text-muted-foreground">Allocation by category</p>
              </div>
              <div className="flex-1 flex items-end gap-4 justify-center px-4 pb-4">
                {dashboard?.sector_distributions.map((sector, index) => {
                  const percentage =
                    sector.sector_budget > 0
                      ? Math.min((sector.sector_collection / sector.sector_budget) * 100, 100)
                      : 0;
                  const bgColors = [
                    { bg: "bg-primary/10", fill: "bg-primary", hover: "group-hover:bg-primary/80" },
                    { bg: "bg-blue-50 dark:bg-blue-900/10", fill: "bg-blue-500", hover: "group-hover:bg-blue-600" },
                    { bg: "bg-orange-50 dark:bg-orange-900/10", fill: "bg-orange-400", hover: "group-hover:bg-orange-500" },
                    { bg: "bg-red-50 dark:bg-red-900/10", fill: "bg-red-500", hover: "group-hover:bg-red-600" },
                  ];
                  const color = bgColors[index % bgColors.length];
                  
                  return (
                    <div
                      key={sector.sector_name}
                      className="flex flex-col gap-2 w-full group cursor-pointer relative"
                    >
                      {/* Tooltip - shows on hover */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                        <div className="bg-popover text-popover-foreground px-3 py-2 rounded-lg shadow-lg border text-xs whitespace-nowrap">
                          <div className="font-semibold mb-1">{sector.sector_name}</div>
                          <div>Budget: {sector.sector_budget.toLocaleString()}</div>
                          <div>Collection: {sector.sector_collection.toLocaleString()}</div>
                          <div>Progress: {percentage.toFixed(1)}%</div>
                        </div>
                      </div>
                      
                      {/* Bar chart container with fixed height for alignment */}
                      <div className="flex flex-col items-center gap-2">
                        <div className={`w-full ${color.bg} rounded-t-md relative h-32 overflow-hidden`}>
                          <div
                            className={`${color.fill} absolute bottom-0 w-full transition-all duration-500 ${color.hover}`}
                            style={{ height: `${percentage}%` }}
                          />
                        </div>
                        
                        {/* Label with fixed height container to prevent layout shift */}
                        <div className="h-8 flex items-start justify-center">
                          <span className="text-xs font-semibold text-muted-foreground text-center leading-tight">
                            {sector.sector_name}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </section>
         
         <section className="w-full mt-4 mb-4">
            <div className="bg-green-500 text-white p-6 rounded-xl shadow-sm border flex justify-between items-center w-full">
              {/* Left side */}
              <div className="flex flex-col">
                <h3 className="text-lg font-bold">This Month</h3>
                <p className="text-sm text-green-100">Collection</p>
              </div>

              {/* Right side */}
              <h1 className="text-2xl font-bold">{dashboard?.this_month_collection} Tk</h1>
            </div>
          </section>


          {/* Campaigns & Activity */}
          <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Campaign Cards */}
            <div className="xl:col-span-2 flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold">Active Campaigns</h3>
                <Link
                  href="/sectors"
                  className="text-primary text-sm font-semibold hover:underline"
                >
                  View All
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {dashboard?.active_campaigns.map((campaign, index) => {
                  // Calculate progress percentage
                  const percentage =
                    campaign.budget && campaign.budget > 0
                      ? Math.min((campaign.fund / campaign.budget) * 100, 100)
                      : 0;

                  // Define background and text color palette based on index (reuse theme colors)
                  const colorPalette = [
                    { tagBg: "bg-white/90", tagText: "text-primary", progress: "bg-primary" },
                    { tagBg: "bg-white/90", tagText: "text-blue-500", progress: "bg-blue-500" },
                    { tagBg: "bg-white/90", tagText: "text-orange-400", progress: "bg-orange-400" },
                    { tagBg: "bg-white/90", tagText: "text-red-500", progress: "bg-red-500" },
                  ];
                  const colors = colorPalette[index % colorPalette.length];

                  return (
                    <div
                      key={campaign.id}
                      className="bg-card rounded-xl shadow-sm border overflow-hidden flex flex-col group hover:shadow-md transition-all"
                    >
                      <div
                        className="h-48 bg-cover bg-center relative"
                        style={{ backgroundImage: `url('${campaign.picture?.url}')` }}
                      >
                        <div
                          className={`absolute top-4 left-4 ${colors.tagBg} backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold ${colors.tagText} flex items-center gap-1`}
                        >
                          {campaign.category || "General"}
                        </div>
                      </div>
                      <div className="p-5 flex flex-col gap-4 flex-1">
                        <h4 className="text-lg font-bold leading-tight">{campaign.name}</h4>
                        <div className="flex flex-col gap-2">
                          <div className="flex justify-between text-sm font-medium">
                            <span>tk {campaign.fund.toLocaleString()} raised</span>
                            <span className="text-muted-foreground">
                              of tk {campaign.budget?.toLocaleString() || 0}
                            </span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div
                              className={`${colors.progress} h-2 rounded-full`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                        <Button
                          className={`mt-auto w-full ${
                            colors.progress.includes("bg-") 
                              ? `${colors.progress} text-white shadow-md hover:opacity-90` 
                              : "bg-primary text-white shadow-md hover:opacity-90"
                          }`}
                        >
                          Donate Now
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>


            {/* Recent Activity */}
            <div className="flex flex-col gap-6">
              <div className="bg-card p-6 rounded-xl shadow-sm border flex flex-col h-[420px]">
                <h3 className="text-lg font-bold mb-4">Recent Donations</h3>
                <div className="flex-1 overflow-y-auto pr-2 space-y-4 hide-scrollbar">
                  {dashboard && dashboard.recent_donations && dashboard.recent_donations.length > 0 ? (dashboard?.recent_donations.map((donation, index) => {
                    const donorName = donation.donor_name || "Anonymous";
                    const sectorName = donation.sector_name || "General";
                    const amount = donation.amount.toLocaleString();
                    const createdAt = new Date(donation.created_at);
                    
                    // Time ago string
                    const timeAgo = (() => {
                      const diff = Date.now() - createdAt.getTime();
                      const minutes = Math.floor(diff / 60000);
                      if (minutes < 60) return `${minutes} mins ago`;
                      const hours = Math.floor(minutes / 60);
                      if (hours < 24) return `${hours} hours ago`;
                      const days = Math.floor(hours / 24);
                      return `${days} days ago`;
                    })();

                    // Color palette for avatar based on index
                    const avatarColors = [
                      { bg: "bg-yellow-100", text: "text-yellow-600" },
                      { bg: "bg-purple-100", text: "text-purple-600" },
                      { bg: "bg-blue-100", text: "text-blue-600" },
                      { bg: "bg-green-100", text: "text-green-600" },
                      { bg: "bg-orange-100", text: "text-orange-600" },
                      { bg: "bg-red-100", text: "text-red-600" },
                      { bg: "bg-muted", text: "text-muted-foreground" },
                    ];
                    const avatarColor = avatarColors[index % avatarColors.length];

                    // Initials
                    const initials = donorName !== "Anonymous"
                      ? donorName
                          .split(" ")
                          .map((n: string) => n[0])
                          .join("")
                          .slice(0, 2)
                      : "👤";

                    return (
                      <div key={donation.id} className="flex items-start gap-3">
                        <div
                          className={`size-10 rounded-full ${avatarColor.bg} ${donorName === "Anonymous" ? "flex items-center justify-center text-xl" : "flex items-center justify-center font-bold text-sm"} ${avatarColor.text} shrink-0`}
                        >
                          {initials}
                        </div>
                        <div className="flex flex-col flex-1">
                          <p className="text-sm">
                            <span className="font-semibold">{donorName}</span> donated{" "}
                            <span className="text-primary font-bold">{amount} Tk</span>
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            To {sectorName} • {timeAgo}
                          </p>
                        </div>
                      </div>
                    );
                  })):
                  (
                    <p>No donations yet.</p>
                  )}
                </div>
              </div>
            </div>

          </section>
        </div>
      </main>
    </div>
  )
}
