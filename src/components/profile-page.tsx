"use client";

import { MapPin, Zap, Link } from "lucide-react";
import { useApp } from "@/lib/context";

export function ProfilePage() {
  const { profile, swipedCount } = useApp();

  return (
    <div className="px-4 py-6">
      {/* Header */}
      <div className="text-center mb-8">
        <span className="text-5xl mb-3 block">{profile.avatar}</span>
        <h2 className="text-2xl font-bold">{profile.name}</h2>
        <p className="text-muted flex items-center justify-center gap-1 mt-1">
          <MapPin size={14} />
          London
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        <div className="bg-card rounded-2xl border border-border p-4 text-center">
          <p data-testid="swiped-count" className="text-2xl font-bold text-accent">{swipedCount}</p>
          <p className="text-xs text-muted">Swiped</p>
        </div>
        <div className="bg-card rounded-2xl border border-border p-4 text-center">
          <p className="text-2xl font-bold text-interested">{profile.likedArtists.length}</p>
          <p className="text-xs text-muted">Liked</p>
        </div>
        <div className="bg-card rounded-2xl border border-border p-4 text-center">
          <p className="text-2xl font-bold text-foreground">
            {Object.values(profile.rsvps).filter(Boolean).length}
          </p>
          <p className="text-xs text-muted">RSVPs</p>
        </div>
      </div>

      {/* Taste Profile */}
      <div className="bg-card rounded-2xl border border-border p-5 mb-4">
        <div className="flex items-center gap-2 mb-4">
          <Zap size={18} className="text-accent" />
          <h3 className="font-bold">Your Taste</h3>
        </div>

        {profile.likedGenres.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {profile.likedGenres.map((genre) => (
              <span
                key={genre}
                className="text-sm px-3 py-1.5 rounded-full bg-accent/10 text-accent font-medium"
              >
                {genre}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-muted text-sm">
            Start swiping in Discover to build your taste profile!
          </p>
        )}
      </div>

      {/* Connected Services */}
      <div className="bg-card rounded-2xl border border-border p-5">
        <div className="flex items-center gap-2 mb-4">
          <Link size={18} className="text-accent" />
          <h3 className="font-bold">Connections</h3>
        </div>

        <div className="space-y-3">
          {(["dice", "spotify", "bandcamp"] as const).map((service) => (
            <div key={service} className="flex items-center justify-between">
              <span className="capitalize font-medium">{service}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  profile.connectedServices[service]
                    ? "bg-going/20 text-going"
                    : "bg-muted/20 text-muted"
                }`}
              >
                {profile.connectedServices[service] ? "Connected" : "Not connected"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
