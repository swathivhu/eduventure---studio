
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
import { ProfilePanel } from "@/components/profile/profile-panel"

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
  { title: "Mission Planner", icon: Calendar, href: "/planner" },
  { title: "Achievements", icon: Trophy, href: "/achievements" },
  { title: "Streaks", icon: Flame, href: "/streaks" },
  { title: "Parent Portal", icon: ShieldCheck, href: "/parent" },
]

export function AppSidebar() {
  const pathname = usePathname()
  const [profileOpen, setProfileOpen] = React.useState(false)

  return (
    <>
      <Sidebar variant="sidebar" collapsible="icon">
        <SidebarHeader className="p-4 flex flex-row items-center gap-2">
          <div className="bg-white rounded-xl p-2 animate-float shadow-lg">
            <Compass className="h-6 w-6 text-primary" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white group-data-[collapsible=icon]:hidden">
            EduVenture AI
          </span>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel className="text-primary-foreground/70 uppercase tracking-widest text-[10px] font-black">Adventure Map</SidebarGroupLabel>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === item.href}
                    tooltip={item.title}
                    className="hover:bg-sidebar-accent transition-colors py-6"
                  >
                    <Link href={item.href}>
                      <item.icon className="h-5 w-5" />
                      <span className="font-bold">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          
          <SidebarGroup>
            <SidebarGroupLabel className="text-primary-foreground/70 uppercase tracking-widest text-[10px] font-black">Personal Gear</SidebarGroupLabel>
            <SidebarMenu>
              {accountItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === item.href}
                    tooltip={item.title}
                    className="hover:bg-sidebar-accent transition-colors py-6"
                  >
                    <Link href={item.href}>
                      <item.icon className="h-5 w-5" />
                      <span className="font-bold">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="p-4">
          <button 
            onClick={() => setProfileOpen(true)}
            className="w-full flex items-center gap-3 p-3 bg-white/10 rounded-2xl group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:bg-transparent border border-white/10 backdrop-blur-sm transition-all hover:bg-white/20 text-left"
          >
            <Avatar className="h-9 w-9 border-2 border-white shadow-sm shrink-0">
              <AvatarImage src="https://picsum.photos/seed/student-1/100/100" />
              <AvatarFallback>EV</AvatarFallback>
            </Avatar>
            <div className="flex flex-col group-data-[collapsible=icon]:hidden overflow-hidden">
              <span className="text-sm font-black text-white truncate">Alex Explorer</span>
              <span className="text-[10px] font-black text-white/70 uppercase tracking-tighter truncate">Level 12 • Grand Scholar</span>
            </div>
          </button>
        </SidebarFooter>
      </Sidebar>

      <ProfilePanel open={profileOpen} onOpenChange={setProfileOpen} />
    </>
  )
}
