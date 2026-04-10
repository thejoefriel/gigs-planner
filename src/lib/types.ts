export type EventType = "gig" | "play" | "comedy" | "exhibition" | "festival" | "club" | "film";

export type RSVPStatus = "interested" | "going" | null;

export interface Event {
  id: string;
  title: string;
  artist: string;
  venue: string;
  date: string;
  time: string;
  imageUrl: string;
  type: EventType;
  genre: string[];
  price: string;
  city: string;
  description: string;
  friendsInterested: Friend[];
  friendsGoing: Friend[];
  source?: "dice" | "spotify" | "bandcamp" | "local";
}

export interface Friend {
  id: string;
  name: string;
  avatar: string;
}

export interface Artist {
  id: string;
  name: string;
  imageUrl: string;
  genre: string[];
  type: EventType;
  description: string;
  popularity: number;
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  city: string;
  travellingTo: string | null;
  likedGenres: string[];
  likedArtists: string[];
  dislikedArtists: string[];
  rsvps: Record<string, RSVPStatus>;
  connectedServices: {
    dice: boolean;
    spotify: boolean;
    bandcamp: boolean;
  };
}

export interface SwipeCard {
  id: string;
  name: string;
  imageUrl: string;
  genre: string[];
  type: EventType;
  tagline: string;
}
