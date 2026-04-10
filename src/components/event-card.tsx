"use client";

import { Heart, CheckCircle, MapPin, Clock, Music } from "lucide-react";
import { Event } from "@/lib/types";
import { useApp } from "@/lib/context";

interface EventCardProps {
  event: Event;
}

const typeColors: Record<string, string> = {
  gig: "bg-purple-500/20 text-purple-300",
  play: "bg-pink-500/20 text-pink-300",
  comedy: "bg-yellow-500/20 text-yellow-300",
  exhibition: "bg-blue-500/20 text-blue-300",
  festival: "bg-green-500/20 text-green-300",
  club: "bg-red-500/20 text-red-300",
  film: "bg-cyan-500/20 text-cyan-300",
};

export function EventCard({ event }: EventCardProps) {
  const { profile, setRSVP } = useApp();
  const currentRSVP = profile.rsvps[event.id] ?? null;

  const handleInterested = () => {
    setRSVP(event.id, currentRSVP === "interested" ? null : "interested");
  };

  const handleGoing = () => {
    setRSVP(event.id, currentRSVP === "going" ? null : "going");
  };

  const formattedDate = new Date(event.date).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  return (
    <div className="bg-card rounded-2xl overflow-hidden border border-border hover:border-accent/30 transition-all">
      {/* Image / Header */}
      <div className="relative h-40 bg-gradient-to-br from-accent/20 to-card flex items-center justify-center">
        <Music size={48} className="text-accent/40" />
        <div className="absolute top-3 left-3">
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${typeColors[event.type] || "bg-muted/20 text-muted"}`}>
            {event.type}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="text-xs font-semibold px-2 py-1 rounded-full bg-card/80 text-foreground">
            {event.price}
          </span>
        </div>
        {event.source && (
          <div className="absolute bottom-3 right-3">
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-card/60 text-muted uppercase tracking-wider">
              via {event.source}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-bold text-lg text-foreground">{event.artist}</h3>
          <p className="text-sm text-muted">{event.title}</p>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted">
          <div className="flex items-center gap-1">
            <MapPin size={14} />
            <span>{event.venue}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} />
            <span>{formattedDate} · {event.time}</span>
          </div>
        </div>

        {/* Genre tags */}
        <div className="flex flex-wrap gap-1.5">
          {event.genre.map((g) => (
            <span key={g} className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent">
              {g}
            </span>
          ))}
        </div>

        {/* Friends */}
        {(event.friendsInterested.length > 0 || event.friendsGoing.length > 0) && (
          <div className="text-xs text-muted space-y-1">
            {event.friendsInterested.length > 0 && (
              <p>
                <span className="text-interested">interested: </span>
                {event.friendsInterested.map((f) => f.name).join(", ")}
              </p>
            )}
            {event.friendsGoing.length > 0 && (
              <p>
                <span className="text-going">going: </span>
                {event.friendsGoing.map((f) => f.name).join(", ")}
              </p>
            )}
          </div>
        )}

        {/* RSVP Buttons */}
        <div className="flex gap-2 pt-1">
          <button
            aria-label="Interested"
            data-active={currentRSVP === "interested" ? "true" : "false"}
            onClick={handleInterested}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              currentRSVP === "interested"
                ? "bg-interested/20 text-interested border border-interested/40"
                : "bg-card-hover text-muted border border-border hover:border-interested/40 hover:text-interested"
            }`}
          >
            <Heart size={16} fill={currentRSVP === "interested" ? "currentColor" : "none"} />
            Interested
          </button>
          <button
            aria-label="Going"
            data-active={currentRSVP === "going" ? "true" : "false"}
            onClick={handleGoing}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              currentRSVP === "going"
                ? "bg-going/20 text-going border border-going/40"
                : "bg-card-hover text-muted border border-border hover:border-going/40 hover:text-going"
            }`}
          >
            <CheckCircle size={16} />
            Going
          </button>
        </div>
      </div>
    </div>
  );
}
