"use client";

import { Link, Music, Radio } from "lucide-react";
import { useApp } from "@/lib/context";

const services = [
  {
    key: "dice" as const,
    name: "DICE",
    description: "Discover events and buy tickets directly through DICE",
    icon: Radio,
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
  },
  {
    key: "spotify" as const,
    name: "Spotify",
    description: "Import your music taste from your listening history",
    icon: Music,
    color: "text-green-400",
    bgColor: "bg-green-500/10",
  },
  {
    key: "bandcamp" as const,
    name: "Bandcamp",
    description: "Find underground artists you've supported on Bandcamp",
    icon: Link,
    color: "text-cyan-400",
    bgColor: "bg-cyan-500/10",
  },
];

export function Integrations() {
  const { profile, toggleService } = useApp();

  return (
    <div className="px-4 py-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold">Connect Your Services</h2>
        <p className="text-sm text-muted mt-1">
          Link your accounts to get personalised recommendations
        </p>
      </div>

      <div className="space-y-4">
        {services.map((service) => {
          const isConnected = profile.connectedServices[service.key];
          const Icon = service.icon;

          return (
            <div
              key={service.key}
              className={`bg-card rounded-2xl border p-5 transition-all ${
                isConnected ? "border-accent/40" : "border-border"
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl ${service.bgColor} flex items-center justify-center`}>
                  <Icon size={24} className={service.color} />
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg">{service.name}</h3>
                    {isConnected && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-going/20 text-going font-medium">
                        Connected
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted mt-1">{service.description}</p>

                  <button
                    onClick={() => toggleService(service.key)}
                    aria-label={isConnected ? `Disconnect ${service.name}` : `Connect ${service.name}`}
                    className={`mt-3 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                      isConnected
                        ? "bg-danger/10 text-danger border border-danger/30 hover:bg-danger/20"
                        : "bg-accent/10 text-accent border border-accent/30 hover:bg-accent/20"
                    }`}
                  >
                    {isConnected ? "Disconnect" : "Connect"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
