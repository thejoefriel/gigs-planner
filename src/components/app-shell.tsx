"use client";

import { useState } from "react";
import { Disc3 } from "lucide-react";
import { BottomNav, TabId } from "./bottom-nav";
import { EventFeed } from "./event-feed";
import { SwipeDiscovery } from "./swipe-discovery";
import { TravelMode } from "./travel-mode";
import { SocialFeed } from "./social-feed";
import { ProfilePage } from "./profile-page";
import { Integrations } from "./integrations";

export function AppShell() {
  const [activeTab, setActiveTab] = useState<TabId>("events");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-lg mx-auto flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2">
            <Disc3 size={24} className="text-accent" />
            <h1 className="text-xl font-bold tracking-tight">
              <span className="text-accent">gigs</span>
              <span className="text-muted font-normal">.planner</span>
            </h1>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-lg mx-auto pb-20">
        {activeTab === "events" && <EventFeed />}
        {activeTab === "discover" && <SwipeDiscovery />}
        {activeTab === "travel" && <TravelMode />}
        {activeTab === "social" && <SocialFeed />}
        {activeTab === "profile" && (
          <div>
            <ProfilePage />
            <div className="border-t border-border mt-4">
              <Integrations />
            </div>
          </div>
        )}
      </main>

      {/* Bottom Nav */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
