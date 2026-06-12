// BooklyPage.tsx
"use client";
import { useState } from "react";
import Sidebar from "./sidebar";
import Header from "./header";
import TrendingBookCard from "./trending-book";
import UserPosts from "./user-posts";
import { MobileFooter } from "@/footer/mobile-view";
import { ExporePage } from "@/app/ExplorePage/page";
// import ExplorePage from "./pages/ExplorePage";
// import MessagesPage from "./pages/MessagesPage";
// import SavedPage from "./pages/SavedPage";
// import ProfilePage from "./pages/ProfilePage";
// import SettingsPage from "./pages/SettingsPage";

// Pages that replace the full feed layout
const FULL_PAGE: Record<string, React.ReactNode> = {
  // eslint-disable-next-line react/jsx-no-undef
  Explore: <ExporePage />,
  // Messages: <MessagesPage />,
  // Saved: <SavedPage />,
  // Profile: <ProfilePage />,
  // Settings: <SettingsPage />,
};

export default function BooklyPage() {
  const [activeNav, setActiveNav] = useState("Feed");
  const fullPage = FULL_PAGE[activeNav];

  return (
    <div className="w-full flex h-screen bg-background font-sans overflow-hidden">
      <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />

      {/* This column must account for footer height on mobile */}
      <div className="flex flex-col flex-1 overflow-hidden pb-[60px] md:pb-0">
        <Header />

        {fullPage ? (
          <main className="flex-1 overflow-y-auto px-6 py-5">{fullPage}</main>
        ) : (
          <div className="flex flex-1 overflow-hidden">
            <main className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              <UserPosts />
            </main>
            <aside className="hidden lg:flex lg:w-64 flex-shrink-0 overflow-y-auto px-4 py-5 space-y-5 lg:border-l lg:border-border">
              <TrendingBookCard />
            </aside>
          </div>
        )}
      </div>

      {/* Fixed to bottom of screen */}
      <MobileFooter activeNav={activeNav} setActiveNav={setActiveNav} />
    </div>
  );
}
