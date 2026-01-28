"use client"

import type React from "react"

import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useEffect, useState } from "react"
import { Donation, fetchDonations } from "../api/donation_api"


export default function DonatePage() {

  const [donations, setDonations] = useState<Donation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDonations()
      .then((data) => setDonations(data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading...</p>


  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase()

  const avatarColors = [
    "bg-yellow-100 text-yellow-600",
    "bg-purple-100 text-purple-600",
    "bg-blue-100 text-blue-600",
    "bg-green-100 text-green-600",
    "bg-red-100 text-red-600",
  ]


  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container mx-auto p-4 md:p-8 max-w-6xl">
        <div className="flex flex-col gap-8">
          {/* Header */}
          <header>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight">Donation</h1>
            <p className="text-muted-foreground mt-2">
              Your contribution helps us make a real difference in communities around the world.
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Donation Form */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Account Details</CardTitle>
                <CardDescription>Choose an account and amount to support</CardDescription>
              </CardHeader>
              <div className="px-4 lg:px-0 grid grid-cols-1 gap-6 lg:grid-cols-3 m-1">
                {/* Row 1: first 3 cards */}
                <Card className="border-2 border-orange-500 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="size-12 text-white rounded-lg flex items-center justify-center text-2xl">
                        <img src="https://static.vecteezy.com/system/resources/previews/039/340/798/non_2x/bkash-logo-free-vector.jpg" alt="" />
                      </div>
                      <div>
                        <CardTitle className="text-base">Bkash</CardTitle>
                        <CardDescription className="text-xs">Send funds via Bkash</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm font-medium">
                      Account Number:<br />
                      <span className="font-bold">015 1871 5233</span>
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-purple-400 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="size-12 text-white rounded-lg flex items-center justify-center text-2xl">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/e/e9/Rocket_ddbl.png" alt="" />
                      </div>
                      <div>
                        <CardTitle className="text-base">Rocket</CardTitle>
                        <CardDescription className="text-xs">Send funds via Rocket</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm font-medium">
                      Account Number:<br />
                      <span className="font-bold">015 1871 5233</span>
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-red-500 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="size-12 bg-red-500 text-white rounded-lg flex items-center justify-center text-2xl">
                        <img src="https://freelogopng.com/images/all_img/1679248787Nagad-Logo.png" alt="" />
                      </div>
                      <div>
                        <CardTitle className="text-base">Nagad</CardTitle>
                        <CardDescription className="text-xs">Send funds via Nagad</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm font-medium">
                      Account Number:<br />
                      <span className="font-bold">015 1871 5233</span>
                    </p>
                  </CardContent>
                </Card>

                {/* Row 2: last 2 cards spanning full width */}
                <div className="lg:col-span-3 flex flex-col lg:flex-row gap-6">
                  <Card className="border-2 border-green-500 hover:shadow-lg transition-shadow flex-1">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="size-12 text-white rounded-lg flex items-center justify-center text-2xl">
                          <img src="https://images.seeklogo.com/logo-png/28/1/islami-bank-bangladesh-ltd-logo-png_seeklogo-288455.png" alt="" />
                        </div>
                        <div>
                          <CardTitle className="text-base">IBBL Bank Account</CardTitle>
                          <CardDescription className="text-xs">Send funds via Bank</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm font-medium">
                        Account Number:<br />
                        <span className="font-bold">20502226700100915</span>
                      </p>
                      <p className="text-sm font-medium">
                        Account Name:<br />
                        <span className="font-bold">Md. Tarekul Islam</span>
                      </p>
                      <p className="text-sm font-medium">
                        Branch:<br />
                        <span className="font-bold">Karwan Bazar Branch</span>
                      </p>
                      <p className="text-sm font-medium">
                        Bank Name:<br />
                        <span className="font-bold">IBBL</span>
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-blue-500 hover:shadow-lg transition-shadow flex-1">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="size-12 text-white rounded-lg flex items-center justify-center text-2xl">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Dutch-bangla-bank-ltd.svg/2048px-Dutch-bangla-bank-ltd.svg.png" alt="" />
                        </div>
                        <div>
                          <CardTitle className="text-base">DBBL Bank Account</CardTitle>
                          <CardDescription className="text-xs">Send funds via Bank</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm font-medium">
                        Account Number:<br />
                        <span className="font-bold">1521050036192</span>
                      </p>
                      <p className="text-sm font-medium">
                        Account Name:<br />
                        <span className="font-bold">Md. Tarekul Islam</span>
                      </p>
                      <p className="text-sm font-medium">
                        Branch:<br />
                        <span className="font-bold">Chowmuhni Branch</span>
                      </p>
                      <p className="text-sm font-medium">
                        Bank Name:<br />
                        <span className="font-bold">Dutch Bangla Bank</span>
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>



            </Card>
            

            {/* Campaign Summary & Impact */}
            <div className="space-y-6">              

              {/* Impact Information */}
              <Card className="bg-primary text-primary-foreground">
                <CardHeader>
                  <CardTitle>Your Impact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">✓</span>
                    <p className="text-sm opacity-90">100% of your donation goes directly to the cause</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-xl">✓</span>
                    <p className="text-sm opacity-90">Real-Time updates on campaign progress</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-xl">✓</span>
                    <p className="text-sm opacity-90">Secure payment processing</p>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Donors */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Donors</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {donations ? (donations.map((donation, index) => {
                      const initials = getInitials(donation.donor_name)
                      const color =
                        avatarColors[index % avatarColors.length]

                      return (
                        <div
                          key={donation.id}
                          className="flex items-center gap-3"
                        >
                          {/* Avatar */}
                          <div
                            className={`size-8 rounded-full flex items-center justify-center font-bold text-xs ${color}`}
                          >
                            {initials || "👤"}
                          </div>

                          {/* Info */}
                          <div className="flex-1">
                            <p className="text-sm font-medium">
                              {donation.donor_name || "Anonymous"}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Donated Tk {donation.amount.toLocaleString()}
                            </p>
                          </div>
                        </div>
                      )
                    })) : <p>No Donation Yet</p>}
                  </div>

                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
