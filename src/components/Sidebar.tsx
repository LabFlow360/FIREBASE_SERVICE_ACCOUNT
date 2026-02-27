"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  HomeIcon,
  BuildingOffice2Icon,
  FolderOpenIcon,
  TruckIcon,
  CreditCardIcon,
  InboxIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: HomeIcon },
  { name: "Clinics", href: "/clinics", icon: BuildingOffice2Icon },
  { name: "Cases", href: "/cases", icon: FolderOpenIcon },
  { name: "Pickups", href: "/pickups", icon: TruckIcon },
  { name: "Deliveries", href: "/deliveries", icon: InboxIcon },
  { name: "Billing", href: "/billing", icon: CreditCardIcon },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const NavLinks = () => (
    <nav className="flex flex-col gap-1 mt-4">
      {navItems.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.name}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors
              ${active
                ? "bg-blue-100 text-blue-700 font-semibold"
                : "text-gray-700 hover:bg-gray-100"}
            `}
            onClick={() => setMobileOpen(false)}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-64 md:h-screen md:fixed md:top-0 md:left-0 bg-white border-r border-gray-200 shadow-sm z-20">
        <div className="flex items-center h-16 px-6 font-bold text-xl text-blue-700 border-b border-gray-100">
          LabFlow360
        </div>
        <NavLinks />
      </aside>

      {/* Mobile Top Bar */}
      <div className="flex md:hidden items-center justify-between h-14 px-4 bg-white border-b border-gray-200 shadow-sm z-30 fixed top-0 left-0 right-0">
        <span className="font-bold text-lg text-blue-700">LabFlow360</span>
        <button
          aria-label="Open navigation"
          onClick={() => setMobileOpen(true)}
        >
          <Bars3Icon className="h-7 w-7 text-gray-700" />
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex">
          <div className="relative flex flex-col w-64 h-full bg-white border-r border-gray-200 shadow-lg">
            <div className="flex items-center h-14 px-4 border-b border-gray-100">
              <span className="font-bold text-lg text-blue-700">LabFlow360</span>
              <button
                aria-label="Close navigation"
                className="ml-auto"
                onClick={() => setMobileOpen(false)}
              >
                <XMarkIcon className="h-7 w-7 text-gray-700" />
              </button>
            </div>
            <NavLinks />
          </div>
          <div
            className="flex-1 bg-black bg-opacity-30"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      {/* Main content wrapper for layout shift */}
      <div className="md:ml-64 pt-16 md:pt-0" />
    </>
  );
}
