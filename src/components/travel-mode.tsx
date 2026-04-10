"use client";

import { ArrowLeft, Plane, MapPin } from "lucide-react";
import { useApp } from "@/lib/context";
import { mockEvents, travelCities } from "@/lib/mock-data";
import { EventCard } from "./event-card";

export function TravelMode() {
  const { profile, setTravelCity } = useApp();
  const selectedCity = profile.travellingTo;

  const cityEvents = selectedCity
    ? mockEvents.filter((e) => e.city.toLowerCase() === selectedCity.toLowerCase())
    : [];

  if (!selectedCity) {
    return (
      <div className="px-4 py-6">
        <div className="text-center mb-8">
          <Plane size={40} className="text-accent mx-auto mb-3" />
          <h2 className="text-2xl font-bold">Where are you heading?</h2>
          <p className="text-muted text-sm mt-1">
            Pick a city and we&apos;ll find events matching your taste
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 max-w-lg mx-auto">
          {travelCities.map((city) => (
            <button
              key={city.name}
              onClick={() => setTravelCity(city.name)}
              className="bg-card border border-border rounded-2xl p-4 text-left hover:border-accent/40 hover:bg-card-hover transition-all group"
            >
              <span className="text-2xl mb-2 block">{city.emoji}</span>
              <h3 className="font-bold text-foreground group-hover:text-accent transition-colors">
                {city.name}
              </h3>
              <p className="text-xs text-muted">{city.country}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-6">
      <div className="flex items-center gap-3 mb-6">
        <button
          aria-label="Back to cities"
          onClick={() => setTravelCity(null)}
          className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:border-accent/40 transition-colors"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <MapPin size={18} className="text-accent" />
            {selectedCity}
          </h2>
          <p className="text-xs text-muted">Events based on your taste profile</p>
        </div>
      </div>

      {cityEvents.length > 0 ? (
        <div className="space-y-4">
          {cityEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-muted">
          <p>No events found in {selectedCity} yet.</p>
          <p className="text-sm mt-1">Check back soon!</p>
        </div>
      )}
    </div>
  );
}
