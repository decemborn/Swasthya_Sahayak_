'use client';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  HeartPulse,
  FileScan,
  CircleDollarSign,
  BookHeart,
  Tent,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Siren,
  ScanSearch,
  Scale,
  BrainCircuit,
  Sparkles,
  HeartHandshake,
  ChevronDown,
  PanelRight,
  Feather,
} from 'lucide-react';
import { Logo } from '../icons/logo';
import { Button } from '../ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';
import React from 'react';

const mainMenuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
];

const aiToolsItems = [
  { href: '/symptom-analyzer', label: 'Symptom Analyzer', icon: HeartPulse },
  { href: '/stree-swasthya', label: 'Stree Swasthya', icon: Feather },
  { href: '/visual-scanner', label: 'Visual Scanner', icon: ScanSearch },
  { href: '/nutrition-analyzer', label: 'Nutrition Analyzer', icon: Scale },
  { href: '/prescription-reader', label: 'Prescription Reader', icon: FileScan },
  { href: '/ai-chat', label: 'AI Health Chat', icon: MessageSquare },
  { href: '/mental-wellness', label: 'Mental Wellness', icon: BrainCircuit },
];

const resourcesItems = [
  { href: '/price-tracker', label: 'Price Tracker', icon: CircleDollarSign },
  { href: '/health-hub', label: 'Health Hub', icon: BookHeart },
  { href: '/health-camps', label: 'Health Camps', icon: Tent },
  { href: '/emergency-contacts', label: 'Emergency', icon: Siren },
];

function CollapsibleSidebarGroup({
  label,
  icon,
  items,
  pathname,
}: {
  label: string;
  icon: React.ElementType;
  items: typeof aiToolsItems;
  pathname: string;
}) {
  const isAnyItemActive = items.some(item => pathname.startsWith(item.href));
  const [isOpen, setIsOpen] = React.useState(isAnyItemActive);
  const Icon = icon;
  const { state, toggleSidebar, isMobile } = useSidebar();

  const isCollapsed = state === 'collapsed' && !isMobile;

  if (isCollapsed) {
    return (
      <SidebarMenuButton
        tooltip={label}
        isActive={isAnyItemActive}
        className="[&>svg]:size-5 text-slate-600 hover:text-teal-700 hover:bg-teal-100/50 data-[active=true]:bg-teal-100 data-[active=true]:text-teal-900 transition-all font-medium"
        onClick={toggleSidebar}
      >
        <Icon />
        <span>{label}</span>
      </SidebarMenuButton>
    );
  }

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
      <CollapsibleTrigger asChild>
        <SidebarMenuButton
          variant="ghost"
          className="h-auto justify-start px-2 py-2 text-slate-700 hover:text-teal-800 hover:bg-teal-50/50 data-[active=true]:bg-teal-50 data-[active=true]:text-teal-900 transition-all font-semibold"
          isActive={isAnyItemActive}
        >
          <div className="flex items-center gap-2">
            <Icon className="size-5 text-teal-600" />
            {label}
          </div>
          <ChevronDown
            className={cn(
              'ml-auto h-4 w-4 transition-transform text-teal-400',
              isOpen && 'rotate-180'
            )}
          />
        </SidebarMenuButton>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <SidebarMenu className="pl-4 pt-1 space-y-1">
          {items.map(({ href, label, icon: ItemIcon }) => (
            <SidebarMenuItem key={href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === href}
                tooltip={label}
                variant="ghost"
                className="h-9 justify-start text-slate-600 hover:text-teal-700 hover:bg-teal-100/40 data-[active=true]:bg-teal-100/80 data-[active=true]:text-teal-900 data-[active=true]:font-medium transition-all"
              >
                <Link href={href}>
                  <ItemIcon className="opacity-80 group-hover:opacity-100" />
                  <span>{label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </CollapsibleContent>
    </Collapsible>
  );
}

export function AppSidebar() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  return (
    <>
      <SidebarHeader className="pb-4 pt-5 px-3">
        <div className="flex items-center justify-between group-data-[collapsible=icon]:justify-center transition-all">
          <div className="flex items-center gap-2 group-data-[collapsible=icon]:gap-0">
            <div className="p-1 bg-teal-50 rounded-lg group-data-[collapsible=icon]:bg-transparent transition-all">
                <Logo className="h-7 w-7 text-teal-700" />
            </div>
            <span className="text-xl font-bold font-headline text-teal-950 tracking-tight group-data-[collapsible=icon]:hidden transition-all duration-300 overflow-hidden">
              Swasthya
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setOpenMobile(false)}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
        </div>
      </SidebarHeader>

      <SidebarMenu className="flex-1 space-y-2 px-3">
        {mainMenuItems.map(({ href, label, icon: Icon }) => (
          <SidebarMenuItem key={href}>
            <SidebarMenuButton
              asChild
              isActive={pathname === href}
              tooltip={label}
              className="[&>svg]:size-5 py-3 font-medium text-slate-700 hover:text-teal-800 hover:bg-teal-100/50 data-[active=true]:bg-teal-100 data-[active=true]:text-teal-900 transition-all rounded-lg"
            >
              <Link href={href}>
                <Icon className="text-teal-600" />
                <span>{label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}

        <div className="py-2">
            <CollapsibleSidebarGroup
            label="AI Tools"
            icon={Sparkles}
            items={aiToolsItems}
            pathname={pathname}
            />
        </div>

        <div className="py-2">
            <CollapsibleSidebarGroup
            label="Resources"
            icon={HeartHandshake}
            items={resourcesItems}
            pathname={pathname}
            />
        </div>
      </SidebarMenu>

      <SidebarFooter className="group-data-[collapsible=icon]:hidden p-4">
        <div className="p-3 bg-teal-50/50 rounded-xl border border-teal-100 text-center">
            <p className="text-xs font-medium text-teal-800">
             © {new Date().getFullYear()} Swasthya Sahayak
            </p>
             <p className="text-[10px] text-teal-600/70 mt-1">
                AI Powered Health Companion
            </p>
        </div>
      </SidebarFooter>
    </>
  );
}
