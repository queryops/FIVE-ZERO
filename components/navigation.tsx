"use client"

import { ShoppingCart, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Navigation() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Image
              src="/FIVE-ZERO/images/logo.jpg"
              alt="FIVE ZERO"
              width={50}
              height={50}
              className="h-10 w-10 md:h-12 md:w-12"
            />
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-black tracking-tight">FIVE ZERO</span>
              <span className="text-[10px] md:text-xs text-muted-foreground leading-none">El Hype de la Sabana</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#sneakers" className="text-sm font-semibold hover:text-primary transition-colors">
              SNEAKERS
            </a>
            <a href="#streetwear" className="text-sm font-semibold hover:text-primary transition-colors">
              STREETWEAR
            </a>
            <a href="#apple" className="text-sm font-semibold hover:text-primary transition-colors">
              APPLE ZONE
            </a>
            <a href="#drops" className="text-sm font-semibold hover:text-primary transition-colors">
              DROPS
            </a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
                0
              </span>
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
