"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { UserProfile, RSVPStatus } from "./types";

const defaultProfile: UserProfile = {
  id: "u1",
  name: "You",
  avatar: "🎧",
  city: "London",
  travellingTo: null,
  likedGenres: [],
  likedArtists: [],
  dislikedArtists: [],
  rsvps: {},
  connectedServices: {
    dice: false,
    spotify: false,
    bandcamp: false,
  },
};

interface AppContextValue {
  profile: UserProfile;
  setRSVP: (eventId: string, status: RSVPStatus) => void;
  likeArtist: (artistId: string, genres: string[]) => void;
  dislikeArtist: (artistId: string) => void;
  setTravelCity: (city: string | null) => void;
  toggleService: (service: "dice" | "spotify" | "bandcamp") => void;
  swipedCount: number;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [swipedCount, setSwipedCount] = useState(0);

  const setRSVP = useCallback((eventId: string, status: RSVPStatus) => {
    setProfile((prev) => ({
      ...prev,
      rsvps: { ...prev.rsvps, [eventId]: status },
    }));
  }, []);

  const likeArtist = useCallback((artistId: string, genres: string[]) => {
    setSwipedCount((c) => c + 1);
    setProfile((prev) => {
      const newGenres = [...new Set([...prev.likedGenres, ...genres])];
      return {
        ...prev,
        likedArtists: [...new Set([...prev.likedArtists, artistId])],
        likedGenres: newGenres,
      };
    });
  }, []);

  const dislikeArtist = useCallback((artistId: string) => {
    setSwipedCount((c) => c + 1);
    setProfile((prev) => ({
      ...prev,
      dislikedArtists: [...new Set([...prev.dislikedArtists, artistId])],
    }));
  }, []);

  const setTravelCity = useCallback((city: string | null) => {
    setProfile((prev) => ({ ...prev, travellingTo: city }));
  }, []);

  const toggleService = useCallback((service: "dice" | "spotify" | "bandcamp") => {
    setProfile((prev) => ({
      ...prev,
      connectedServices: {
        ...prev.connectedServices,
        [service]: !prev.connectedServices[service],
      },
    }));
  }, []);

  return (
    <AppContext.Provider
      value={{ profile, setRSVP, likeArtist, dislikeArtist, setTravelCity, toggleService, swipedCount }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
