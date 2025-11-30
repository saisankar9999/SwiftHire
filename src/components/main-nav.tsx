'use client'

import { usePathname } from 'next/navigation'
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar'
import { LayoutGrid, Kanban, Shield } from 'lucide-react'
import Link from 'next/link'

const links = [
  { href: '/dashboard', label: 'Job Recommendations', icon: LayoutGrid },
  { href: '/dashboard/tracker', label: 'Application Tracker', icon: Kanban },
  { href: '/dashboard/admin', label: 'Admin Console', icon: Shield, admin: true },
]

export default function MainNav() {
  const pathname = usePathname()
  // In a real app, you'd get this from user context
  const isAdmin = true 

  return (
    <SidebarMenu>
      {links.map((link) => {
        if (link.admin && !isAdmin) {
          return null
        }
        return (
          <SidebarMenuItem key={link.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname === link.href}
              tooltip={{ children: link.label }}
            >
              <Link href={link.href}>
                <link.icon />
                <span>{link.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )
      })}
    </SidebarMenu>
  )
}
