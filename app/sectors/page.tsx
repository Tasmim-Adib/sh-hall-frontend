"use client"

import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { useEffect, useState } from "react"
import { fetchSectorDashboard, SectorResponse } from "../api/sector_api"
import { BookOpen, Car, Coffee, Dumbbell, House, MoreHorizontal, Scissors } from "lucide-react"

export default function SectorsPage() {

  const [data, setData] = useState<SectorResponse | null>(null)
  const [selectedTab, setSelectedTab] = useState<string>("")
  const colorPalette = [
    { color: "bg-primary text-primary-foreground", borderColor: "border-primary" },
    { color: "bg-blue-500 text-white", borderColor: "border-blue-500" },
    { color: "bg-cyan-500 text-white", borderColor: "border-cyan-500" },
    { color: "bg-orange-500 text-white", borderColor: "border-orange-500" },
    { color: "bg-red-500 text-white", borderColor: "border-red-500" },
  ];

  const categoryIcons: Record<string, React.ReactNode> = {
    "Reading Room": <BookOpen size={24} />,
    "Gym": <Dumbbell size={24} />,
    "Mosque": <House size={24} />,
    "Salon": <Scissors size={24} />,
    "Garage": <Car size={24} />,
    "Others": <MoreHorizontal size={24} />,
  };

  useEffect(() => {
    fetchSectorDashboard().then((res) => {
      setData(res)
      if (res.category_summary_dashboard.length > 0) {
        setSelectedTab(res.category_summary_dashboard[0].category) // set first tab
      }
    })
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container mx-auto p-4 md:p-8 max-w-[1400px]">
        <div className="flex flex-col gap-8">
          {/* Header */}
          <header>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight">Campaign Sectors</h1>
            <p className="text-muted-foreground mt-2">
              Explore our active campaigns across different sectors and make a difference today.
            </p>
          </header>

          {/* Sector Overview Cards */}

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            
            {data?.category_summary_dashboard.map((category, index) => {

              const theme = colorPalette[index % colorPalette.length];

              const percentage =
                category.budget > 0
                  ? Math.min((category.fund / category.budget) * 100, 100)
                  : 0;

              return (
                <Card
                  key={category.category}
                  className={`border-2 ${theme.borderColor} hover:shadow-lg transition-shadow`}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`size-12 ${theme.color} rounded-lg flex items-center justify-center text-2xl`}
                      >
                        {categoryIcons[category.category] || <MoreHorizontal size={24} />}
                      </div>
                      <div>
                        <CardTitle className="text-base">{category.category}</CardTitle>
                        <CardDescription className="text-xs">
                          {category.sector_count} campaigns
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">
                        Tk {category.fund.toLocaleString()}
                      </span>
                      <span className="text-muted-foreground">
                        of Tk {category.budget.toLocaleString()}
                      </span>
                    </div>

                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${theme.color}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </section>


          {/* Tabbed Sector View */}
          <Tabs
            value={selectedTab} onValueChange={setSelectedTab} className="w-full"
          >
            {/* Tabs header */}
            <TabsList className="w-full justify-start overflow-x-auto flex-wrap h-auto gap-2">
              {data?.category_summary_dashboard.map((cat) => (
                <TabsTrigger
                  key={cat.category}
                  value={cat.category}
                  className="gap-2"
                >
                  {categoryIcons[cat.category] || <MoreHorizontal size={24} />} {cat.category}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Tabs content */}
            {data?.category_summary_dashboard.map((cat, index) => {
              const sectors = data?.sector_summary_dashboard ?? [];
              const categorySectors = sectors.filter(
                (sector) => sector.category === cat.category
              );

              const theme = colorPalette[index % colorPalette.length];

              return (
                <TabsContent
                  key={cat.category}
                  value={cat.category}
                  className="mt-6"
                >
                  <div className="space-y-6">
                    {/* Category Header */}
                    <div className={`${theme.color} p-6 rounded-xl`}>
                      <div className="flex justify-between items-center flex-wrap gap-4">
                        <div>
                          <h2 className="text-2xl font-bold text-white">{cat.category}</h2>
                          <p className="text-sm text-white">
                            {cat.sector_count} active campaigns
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-3xl font-black text-white">
                            Tk {cat.fund.toLocaleString()}
                          </p>
                          <p className="text-sm text-white">
                            raised of Tk {cat.budget.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Campaign / Sector Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {categorySectors.map((sector) => {
                        const percentage =
                          sector.budget > 0
                            ? Math.min((sector.fund / sector.budget) * 100, 100)
                            : 0;

                        return (
                          <Card
                            key={sector.id}
                            className="overflow-hidden hover:shadow-lg transition-shadow"
                          >
                            <div
                              className="h-48 bg-cover bg-center"
                              style={{
                                backgroundImage: sector.picture_url?.url
                                  ? `url(${sector.picture_url.url})`
                                  : undefined,
                              }}
                            />

                            <CardHeader>
                              <CardTitle className="text-lg">{sector.name}</CardTitle>
                              <CardDescription>{sector.description}</CardDescription>
                            </CardHeader>

                            <CardContent className="space-y-4">
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm font-medium">
                                  <span>
                                    Tk {sector.fund.toLocaleString()} raised
                                  </span>
                                  <span className="text-muted-foreground">
                                    Tk {sector.budget.toLocaleString()}
                                  </span>
                                </div>

                                <div className="w-full bg-muted rounded-full h-2">
                                  <div
                                    className={`h-2 rounded-full ${theme.color}`}
                                    style={{ width: `${percentage}%` }}
                                  />
                                </div>

                                <p className="text-xs text-muted-foreground">
                                  {sector.donors} donors • {Math.round(percentage)}% funded
                                </p>
                              </div>

                              <Link href="/donate">
                                <Button
                                  className={`w-full shadow-md ${theme.color.split(" ")[0]} ${theme.color.split(" ")[1]} hover:bg-opacity-90`}
                                >
                                  Donate Now
                                </Button>
                              </Link>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </div>
                </TabsContent>
              );
            })}
          </Tabs>


        </div>
      </main>
    </div>
  )
}
