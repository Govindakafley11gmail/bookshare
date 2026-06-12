// components/Sidebar.tsx
"use client";

import { navItems } from "../global-data/home-data";

interface SidebarProps {
  activeNav: string;
  setActiveNav: (label: string) => void;
}

export default function Sidebar({ activeNav, setActiveNav }: SidebarProps) {
  return (
    <aside className="md:block hidden  w-70 bg-indigo-950 flex-col py-6 px-3 flex-shrink-0 h-screen">
      <div className="px-2 mb-8">
        <span className="text-white font-bold text-xl tracking-tight">
          book<span className="text-indigo-400">ly</span>
        </span>
      </div>
      <nav className="flex flex-col gap-1">
        {navItems.map(({ label, icon: Icon, badge }) => (
          <button
            key={label}
            onClick={() => setActiveNav(label)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors relative ${
              activeNav === label
                ? "bg-indigo-700 text-white"
                : "text-indigo-300 hover:bg-indigo-800/60 hover:text-white"
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            {label}
            {badge && (
              <span className="ml-auto bg-rose-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {badge}
              </span>
            )}
          </button>
        ))}
      </nav>
    </aside>
  );
}