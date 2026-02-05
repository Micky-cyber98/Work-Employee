'use client';

import { UserNav } from '@/components/layout/user-nav';
import { SidebarNav, type NavItem } from '@/components/layout/sidebar-nav';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { admins } from '@/lib/data';
import { LayoutDashboard, Settings, Users } from 'lucide-react';
import { Icons } from '@/components/icons';

const navItems: NavItem[] = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/employees', label: 'Employees', icon: Users },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = admins[0]; // Mock logged-in user

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2.5 p-2">
            <Icons.logo className="h-7 w-7 text-primary" />
            <span className="text-lg font-semibold tracking-tight group-data-[collapsible=icon]:hidden">
              EmpowerHub
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarNav items={navItems} />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:px-6">
          <SidebarTrigger className="md:hidden" />
          <div className="flex-1" />
          <UserNav user={user} />
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
