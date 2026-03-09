"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  MessageSquare, 
  Video, 
  Languages, 
  Flame, 
  Gamepad2, 
  Calendar, 
  Trophy, 
  Map, 
  Lightbulb, 
  ShieldCheck,
  Compass,
  Palette
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarFooter,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const navItems = [
  { title: "Dashboard", icon: LayoutDashboard, href: "/" },
  { title: "AI Study Buddy", icon: MessageSquare, href: "/study-buddy" },
  { title: "Concept Refiner", icon: Lightbulb, href: "/refiner" },
  { title: "Learning Hub", icon: Video, href: "/learning" },
  { title: "Art Studio", icon: Palette, href: "/art-studio" },
  { title: "Smart Translator", icon: Languages, href: "/translator" },
  { title: "Quiz Arena", icon: Gamepad2, href: "/games" },
  { title: "Treasure Hunt", icon: Map, href: "/treasure-hunt" },
]

const accountItems = [
  { title: "My Planner", icon: Calendar, href: "/planner" },
  { title: "Achievements", icon: Trophy, href: "/achievements" },
  { title: "Streaks", icon: Flame, href: "/streaks" },
  { title: "Parent Portal", icon: ShieldCheck, href: "/parent" },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader className="p-4 flex flex-row items-center gap-2">
        <div className="bg-accent rounded-xl p-2 animate-float">
          <Compass className="h-6 w-6 text-primary-foreground" />
        </div>
        <span className="font-bold text-xl tracking-tight text-white group-data-[collapsible=icon]:hidden">
          EduVenture AI
        </span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-primary-foreground/70">Adventure Map</SidebarGroupLabel>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton 
                  asChild 
                  isActive={pathname === item.href}
                  tooltip={item.title}
                  className="hover:bg-sidebar-accent transition-colors"
                >
                  <Link href={item.href}>
                    <item.icon className="h-5 w-5" />
                    <span className="font-medium">{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        
        <SidebarGroup>
          <SidebarGroupLabel className="text-primary-foreground/70">Personal Gear</SidebarGroupLabel>
          <SidebarMenu>
            {accountItems.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton 
                  asChild 
                  isActive={pathname === item.href}
                  tooltip={item.title}
                  className="hover:bg-sidebar-accent transition-colors"
                >
                  <Link href={item.href}>
                    <item.icon className="h-5 w-5" />
                    <span className="font-medium">{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <div className="flex items-center gap-3 p-2 bg-sidebar-accent rounded-xl group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:bg-transparent">
          <Avatar className="h-9 w-9 border-2 border-accent">
            <AvatarImage src="https://picsum.photos/seed/student-1/100/100" />
            <AvatarFallback>EV</AvatarFallback>
          </Avatar>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-bold">Alex Explorer</span>
            <span className="text-xs text-primary-foreground/70">Level 12 • Hero</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
