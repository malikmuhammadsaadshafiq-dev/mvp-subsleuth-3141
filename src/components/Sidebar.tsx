'use client';

import { useState } from 'react';
import { LayoutDashboard, Home, Settings, ChevronLeft, ChevronRight, Receipt } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { id: 'home', label: 'Subscriptions', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div
      className={cn(
        "h-screen bg-[#141414] border-r border-white/[.08] flex flex-col transition-all duration-150",
        collapsed ? "w-12" : "w-60"
      )}
    >
      <div className="h-12 flex items-center px-3 border-b border-white/[.08]">
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-[#a78bfa] flex items-center justify-center shrink-0">
            <Receipt className="w-4 h-4 text-black" />
          </div>
          {!collapsed && (
            <span className="font-semibold text-white whitespace-nowrap">SubSleuth</span>
          )}
        </div>
      </div>

      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-2 py-2 rounded-md text-sm font-medium transition-colors interactive",
                isActive 
                  ? "bg-[#a78bfa]/10 text-[#a78bfa]" 
                  : "text-white/60 hover:text-white hover:bg-white/[.05]"
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="p-2 border-t border-white/[.08]">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center p-2 text-white/40 hover:text-white hover:bg-white/[.05] rounded-md transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}