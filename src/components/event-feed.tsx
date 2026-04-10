"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { mockEvents } from "@/lib/mock-data";
import { EventType } from "@/lib/types";
import { EventCard } from "./event-card";

const filterOptions: { label: string; value: EventType | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Gigs", value: "gig" },
  { label: "Theatre", value: "play" },
  { label: "Comedy", value: "comedy" },
  { label: "Clubs", value: "club" },
  { label: "Festivals", value: "festival" },
  { label: "Exhibitions", value: "exhibition" },
];

export function EventFeed() {
  const [filter, setFilter] = useState<EventType | "all">("all");
  const [search, setSearch] = useState("");

  const londonEvents = mockEvents.filter((e) => e.city === "London");

  const filtered = londonEvents
    .filter((e) => filter === "all" || e.type === filter)
    .filter(
      (e) =>
        search === "" ||
        e.artist.toLowerCase().includes(search.toLowerCase()) ||
        e.venue.toLowerCase().includes(search.toLowerCase()) ||
        e.genre.some((g) => g.toLowerCase().includes(search.toLowerCase()))
    );

  return (
    <div className="px-4 py-4">
      {/* Search */}
      <div className="relative mb-4">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text"
          placeholder="Search artists, venues, genres..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-accent/50 transition-colors"
        />
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-hide">
        {filterOptions.map((opt) => (
          <button
            key={opt.value}
            aria-label={opt.label}
            onClick={() => setFilter(opt.value)}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              filter === opt.value
                ? "bg-accent text-white"
                : "bg-card border border-border text-muted hover:text-foreground"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Event List */}
      <div className="space-y-4">
        {filtered.length > 0 ? (
          filtered.map((event) => <EventCard key={event.id} event={event} />)
        ) : (
          <div className="text-center py-12 text-muted">
            <p>No events found</p>
            <p className="text-sm mt-1">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
