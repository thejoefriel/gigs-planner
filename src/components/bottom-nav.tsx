"use client";

import { Calendar, Compass, Plane, Users, User } from "lucide-react";

export type TabId = "events" | "discover" | "travel" | "social" | "profile";

interface BottomNavProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const tabs: { id: TabId; label: string; icon: typeof Calendar }[] = [
  { id: "events", label: "Events", icon: Calendar },
  { id: "discover", label: "Discover", icon: Compass },
  { id: "travel", label: "Travel", icon: Plane },
  { id: "social", label: "Social", icon: Users },
  { id: "profile", label: "Profile", icon: User },
];

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#0a0a0f]/95 backdrop-blur-lg border-t border-border z-50">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            aria-label={label}
            data-active={activeTab === id ? "true" : "false"}
            onClick={() => onTabChange(id)}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
              activeTab === id
                ? "text-accent"
                : "text-muted hover:text-foreground"
            }`}
          >
            <Icon size={20} />
            <span className="text-xs font-medium">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
