"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ChartColumn } from "lucide-react"

const navItems = [
  { name: "Dashboard", href: "/" },
  { name: "Sectors", href: "/sectors"},
  { name: "Donate", href: "/donate" },
]

export function Navbar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex flex-col">
            <h1 className="text-base font-bold leading-tight">Shahidullah Hall</h1>
            <p className="text-primary text-xs font-medium">Donation Portal</p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname === item.href
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              <span>{item.name}</span>
            </Link>
          ))}
        </div>

        {/* User Profile & Mobile Menu */}
        <div className="flex items-center gap-3">
          {/* Desktop Profile */}
          <div className="hidden md:flex items-center gap-3 border-l border-border pl-4">
            <div
              className="size-9 rounded-full bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD4zdsg-Hpx_z_uiUfnsBwIrbRVms7WaYTNE4vAyYvXozifBr4UUgOlJu9jrldHvWQxi88Ct5bJOTJsY1OMQiPQlmF-aWcKsEWfM1sN_h3lEgGuW4XC-Ep-Yneigl1B44-2AokIJmAK3hJKZ4uGV__QKo4Xj6q7znnJvnsfdAmAPa8WLWbRZKvwkMEtvyj-M85W5YrZKOAfxi0qReikBYWuoU3OMYqofdedQ6B_bmgcSwSsOtxExHRy2cJZRXp3rzFpGkvIMAdxjlRl')",
              }}
            />
            <div className="flex flex-col">
              <p className="text-sm font-semibold">Shahidullah Hall Sangshad</p>
              <p className="text-xs text-muted-foreground">Campaign Manager</p>
            </div>
          </div>

          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <span className="text-xl">☰</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <div className="flex flex-col gap-6 mt-6">
                {/* Mobile Profile */}
                <div className="flex items-center gap-3 pb-4 border-b border-border">
                  <div
                    className="size-10 rounded-full bg-cover bg-center"
                    style={{
                      backgroundImage:
                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD4zdsg-Hpx_z_uiUfnsBwIrbRVms7WaYTNE4vAyYvXozifBr4UUgOlJu9jrldHvWQxi88Ct5bJOTJsY1OMQiPQlmF-aWcKsEWfM1sN_h3lEgGuW4XC-Ep-Yneigl1B44-2AokIJmAK3hJKZ4uGV__QKo4Xj6q7znnJvnsfdAmAPa8WLWbRZKvwkMEtvyj-M85W5YrZKOAfxi0qReikBYWuoU3OMYqofdedQ6B_bmgcSwSsOtxExHRy2cJZRXp3rzFpGkvIMAdxjlRl')",
                    }}
                  />
                  <div className="flex flex-col">
                    <p className="text-sm font-semibold">Shahidullah Hall Sangshad</p>
                    <p className="text-xs text-muted-foreground">Campaign Manager</p>
                  </div>
                </div>

                {/* Mobile Navigation Links */}
                <nav className="flex flex-col gap-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                        pathname === item.href
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      }`}
                    >
                      <span>{item.name}</span>
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
