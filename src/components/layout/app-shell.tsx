'use client';
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from '@/components/ui/sidebar';
import { AppSidebar } from './sidebar';
import { Header } from './header';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { WifiOff } from 'lucide-react';
import { useAppStatus } from '@/context/app-status-context';

export function AppShell({ children }: { children: React.ReactNode }) {
  const { isOffline } = useAppStatus();
  return (
    <SidebarProvider>
      <Sidebar 
        collapsible="icon" 
        variant="sidebar" 
        side="left"
        className="bg-gradient-to-b from-teal-50 via-white to-teal-50 border-r border-teal-100"
      >
        <AppSidebar />
      </Sidebar>
      <SidebarInset className="bg-transparent">
        <Header />
        {isOffline && (
            <Alert variant="destructive" className="m-4">
              <WifiOff className="h-4 w-4" />
              <AlertTitle>You are offline</AlertTitle>
              <AlertDescription>
                Some features may be unavailable. Your data will sync when you reconnect.
              </AlertDescription>
            </Alert>
          )}
        <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
