"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  label: string;
  icon?: JSX.Element;
  href?: string;
  children?: { label: string; href: string }[];
};

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/", icon: <span className="i-[ph--gauge]" /> },
  {
    label: "Cars",
    icon: <span className="i-[ph--car]" />,
    children: [
      { label: "All Cars", href: "/cars" },
      { label: "Add Car", href: "/cars/add" },
      { label: "Categories", href: "/cars/categories" },
      { label: "Maintenance", href: "/cars/maintenance" },
    ],
  },
    {
    label: "Users",
    // icon: <span className="i-[ph--user]" />,
    children: [
      { label: "All user", href: "/users" },
      { label: "Add user", href: "/users/add" },
    ],
  },
  {
    label: "Bookings",
    icon: <span className="i-[ph--calendar-check]" />,
    children: [
      { label: "All", href: "/bookings" },
      { label: "Pending", href: "/bookings/pending" },
      { label: "Confirmed", href: "/bookings/confirmed" },
      { label: "Cancelled", href: "/bookings/cancelled" },
    ],
  },
  {
    label: "Customers",
    icon: <span className="i-[ph--users]" />,
    children: [
      { label: "All", href: "/customers" },
      { label: "Feedback", href: "/customers/feedback" },
      { label: "Blocked", href: "/customers/blocked" },
    ],
  },
  {
    label: "Payments",
    icon: <span className="i-[ph--credit-card]" />,
    children: [
      { label: "History", href: "/payments" },
      { label: "Pending", href: "/payments/pending" },
      { label: "Reports", href: "/payments/reports" },
    ],
  },
  {
    label: "Reports & Analytics",
    icon: <span className="i-[ph--chart-bar]" />,
    children: [
      { label: "Bookings", href: "/reports/bookings" },
      { label: "Revenue", href: "/reports/revenue" },
      { label: "Popular Cars", href: "/reports/popular-cars" },
    ],
  },
  { label: "Reviews", href: "/reviews", icon: <span className="i-[ph--star]" /> },
  { label: "Notifications", href: "/notifications", icon: <span className="i-[ph--bell]" /> },
  {
    label: "Settings",
    icon: <span className="i-[ph--gear]" />,
    children: [
      { label: "Profile", href: "/settings/profile" },
      { label: "Users", href: "/settings/users" },
      { label: "Roles & Permissions", href: "/settings/roles" },
      { label: "App Settings", href: "/settings/app" },
    ],
  },
  { label: "Logout", href: "/logout", icon: <span className="i-[ph--sign-out]" /> },
];

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleSection = (label: string) => {
    setOpenSections((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex">
      {/* Sidebar */}
      <aside className={`fixed z-40 inset-y-0 left-0 w-64 md:w-72 bg-[#0B1220] text-white transition-transform duration-300 ease-in-out ${mobileOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 border-r border-white/10`}
        aria-label="Sidebar">
        <div className="h-full flex flex-col">
          <div className="h-14 flex items-center px-4 md:px-5 border-b border-white/10">
            <div className="h-8 w-8 rounded-lg bg-blue-600/20 grid place-items-center text-blue-400 mr-2.5">🚗</div>
            <span className="font-semibold tracking-wide text-sm">Car Rental Admin</span>
          </div>
          <nav className="px-2.5 py-3 overflow-y-auto flex-1">
            <ul className="space-y-0.5">
              {navItems.map((item) => {
                const isActive = item.href ? pathname === item.href : false;
                const hasChildren = !!item.children?.length;
                const isOpen = openSections[item.label] || isActive;
                const baseItem = (
                  <div className={`flex items-center gap-2.5 px-3 py-2 rounded-lg cursor-pointer select-none ${isActive ? "bg-blue-600 text-white" : "hover:bg-white/5"}`}
                    onClick={() => hasChildren ? toggleSection(item.label) : undefined}>
                    <span className={`text-base ${isActive ? "text-white" : "text-blue-300"}`}>{item.icon}</span>
                    <span className="text-[13px] font-medium">{item.label}</span>
                    {hasChildren && (
                      <span className={`ml-auto text-[11px] ${isOpen ? "rotate-90" : ""}`}>▸</span>
                    )}
                  </div>
                );

                return (
                  <li key={item.label}>
                    {item.href && !hasChildren ? (
                      <Link href={item.href} className="block">
                        {baseItem}
                      </Link>
                    ) : (
                      baseItem
                    )}
                    {hasChildren && isOpen && (
                      <ul className="mt-0.5 space-y-0.5 pl-8">
                        {item.children!.map((child) => {
                          const childActive = pathname === child.href;
                          return (
                            <li key={child.href}>
                              <Link href={child.href} className={`block px-3 py-2 rounded-md text-[13px] ${childActive ? "bg-blue-600 text-white" : "text-gray-300 hover:text-white hover:bg-white/5"}`}>
                                {child.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="p-3 text-[11px] text-white/50 border-t border-white/10">© {new Date().getFullYear()} Nova Mobility</div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 md:ml-72 w-full md:ml-[18rem]">
        <header className="h-14 sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-gray-200 flex items-center px-3 md:px-5 shadow-sm">
          <button aria-label="Open Menu" className="md:hidden mr-2.5 h-9 w-9 rounded-lg grid place-items-center border border-gray-200" onClick={() => setMobileOpen((v) => !v)}>
            <span className="i-[ph--list]" />
          </button>
          <h1 className="font-semibold text-gray-800 text-sm md:text-base">Dashboard</h1>
          <div className="ml-auto flex items-center gap-3">
            <input placeholder="Search..." className="h-9 w-44 md:w-64 rounded-md border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <button className="h-9 w-9 rounded-full bg-blue-50 text-blue-600 grid place-items-center border border-blue-100">⎈</button>
          </div>
        </header>
        <main className="p-3 md:p-5 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}


