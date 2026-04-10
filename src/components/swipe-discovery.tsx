"use client";

import { useState } from "react";
import { X, Heart, Music, Sparkles } from "lucide-react";
import { swipeCards } from "@/lib/mock-data";
import { useApp } from "@/lib/context";

export function SwipeDiscovery() {
  const { likeArtist, dislikeArtist, swipedCount } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentCard = swipeCards[currentIndex];

  const handleLike = () => {
    if (!currentCard) return;
    likeArtist(currentCard.id, currentCard.genre);
    setCurrentIndex((i) => i + 1);
  };

  const handleDislike = () => {
    if (!currentCard) return;
    dislikeArtist(currentCard.id);
    setCurrentIndex((i) => i + 1);
  };

  if (!currentCard) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-20 text-center px-6">
        <Sparkles size={48} className="text-accent mb-4" />
        <h2 className="text-2xl font-bold mb-2">You&apos;re all caught up!</h2>
        <p className="text-muted">
          You&apos;ve swiped through {swipedCount} artists and events. Check your profile to see your taste map.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center py-6 px-4">
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold">Build Your Taste</h2>
        <p className="text-sm text-muted mt-1">Swipe to tell us what you&apos;re into</p>
      </div>

      {/* Card */}
      <div
        data-testid="swipe-card"
        className="relative w-full max-w-sm bg-card rounded-3xl overflow-hidden border border-border shadow-2xl animate-slide-in"
      >
        {/* Card Image Area */}
        <div className="h-72 bg-gradient-to-br from-accent/30 via-card to-accent/10 flex items-center justify-center relative">
          <Music size={80} className="text-accent/30" />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-card to-transparent h-24" />
        </div>

        {/* Card Content */}
        <div className="p-5 space-y-3">
          <div>
            <h3 data-testid="swipe-card-name" className="text-2xl font-bold">{currentCard.name}</h3>
            <p className="text-muted text-sm italic mt-1">&ldquo;{currentCard.tagline}&rdquo;</p>
          </div>

          <div data-testid="swipe-card-genres" className="flex flex-wrap gap-2">
            {currentCard.genre.map((g) => (
              <span key={g} className="text-xs px-3 py-1 rounded-full bg-accent/10 text-accent font-medium">
                {g}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-muted">
            <span className={`px-2 py-0.5 rounded-full ${
              currentCard.type === "gig" ? "bg-purple-500/20 text-purple-300" :
              currentCard.type === "club" ? "bg-red-500/20 text-red-300" :
              currentCard.type === "play" ? "bg-pink-500/20 text-pink-300" :
              currentCard.type === "comedy" ? "bg-yellow-500/20 text-yellow-300" :
              "bg-blue-500/20 text-blue-300"
            }`}>
              {currentCard.type}
            </span>
            <span>·</span>
            <span>{currentIndex + 1} of {swipeCards.length}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-8 mt-8">
        <button
          aria-label="Nope"
          onClick={handleDislike}
          className="w-16 h-16 rounded-full bg-danger/10 border-2 border-danger/30 flex items-center justify-center text-danger hover:bg-danger/20 hover:scale-110 transition-all"
        >
          <X size={28} />
        </button>
        <button
          aria-label="Into It"
          onClick={handleLike}
          className="w-20 h-20 rounded-full bg-going/10 border-2 border-going/30 flex items-center justify-center text-going hover:bg-going/20 hover:scale-110 transition-all"
        >
          <Heart size={32} />
        </button>
      </div>

      <p className="text-xs text-muted mt-4">
        {swipedCount} swiped so far
      </p>
    </div>
  );
}
