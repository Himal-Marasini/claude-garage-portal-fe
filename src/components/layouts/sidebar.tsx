"use client";

import { cn } from "@/utils/cn";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  Calendar, 
  Receipt, 
  Package, 
  Shield, 
  DollarSign,
  Headphones,
  Menu,
  X,
  Wrench
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

interface SidebarProps {
  className?: string;
}

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  { name: "Booking Management", href: "/booking-management", icon: Calendar },
  { name: "Bill Management", href: "/dashboard/bills", icon: Receipt },
  { name: "Parts Management", href: "/part-management", icon: Package },
  { name: "Parts Warranty Management", href: "/dashboard/warranty", icon: Shield },
  { name: "Finance Management", href: "/dashboard/finance", icon: DollarSign },
  { name: "CSR Management", href: "/dashboard/csr", icon: Headphones },
];

export function Sidebar({ className }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <div
      className={cn(
        "sidebar-nav transition-all duration-300",
        isCollapsed ? "w-16" : "w-64",
        className
      )}
    >
      <div className="flex h-full flex-col">
        <div className="flex h-16 items-center justify-between px-4 border-b">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Wrench className="w-4 h-4 text-white" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Garage Portal</h2>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-gray-600 hover:text-gray-900"
          >
            {isCollapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
          </Button>
        </div>
        
        <nav className="flex-1 space-y-2 px-3 py-4">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "group flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ease-in-out",
                  "border border-transparent",
                  isActive 
                    ? "bg-blue-600 text-white shadow-md transform scale-[1.02]" 
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 hover:shadow-sm"
                )}
              >
                <item.icon
                  className={cn(
                    "h-5 w-5 flex-shrink-0 transition-colors duration-200",
                    isActive 
                      ? "text-white" 
                      : "text-gray-500 group-hover:text-blue-600",
                    isCollapsed ? "mr-0" : "mr-3"
                  )}
                />
                {!isCollapsed && (
                  <span className="truncate">{item.name}</span>
                )}
                {isActive && !isCollapsed && (
                  <div className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}