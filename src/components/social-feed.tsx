"use client";

import { Users } from "lucide-react";
import { friends, mockEvents } from "@/lib/mock-data";
import { Friend, Event } from "@/lib/types";

interface FriendActivity {
  friend: Friend;
  event: Event;
  status: "interested" | "going";
}

function buildFriendActivities(): FriendActivity[] {
  const activities: FriendActivity[] = [];

  for (const event of mockEvents) {
    for (const friend of event.friendsGoing) {
      activities.push({ friend, event, status: "going" });
    }
    for (const friend of event.friendsInterested) {
      activities.push({ friend, event, status: "interested" });
    }
  }

  // Sort so "going" appears before "interested", then by event date
  activities.sort((a, b) => {
    if (a.status === "going" && b.status !== "going") return -1;
    if (a.status !== "going" && b.status === "going") return 1;
    return new Date(a.event.date).getTime() - new Date(b.event.date).getTime();
  });

  return activities;
}

export function SocialFeed() {
  const activities = buildFriendActivities();

  // Group by friend
  const friendMap = new Map<string, FriendActivity[]>();
  for (const activity of activities) {
    const existing = friendMap.get(activity.friend.id) || [];
    existing.push(activity);
    friendMap.set(activity.friend.id, existing);
  }

  return (
    <div className="px-4 py-6">
      <div className="flex items-center gap-2 mb-6">
        <Users size={24} className="text-accent" />
        <h2 className="text-xl font-bold">Friend Activity</h2>
      </div>

      <div className="space-y-4">
        {Array.from(friendMap.entries()).map(([friendId, friendActivities]) => {
          const friend = friendActivities[0].friend;
          return (
            <div key={friendId} className="bg-card rounded-2xl border border-border p-4">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{friend.avatar}</span>
                <h3 className="font-bold">{friend.name}</h3>
              </div>

              <div className="space-y-2">
                {friendActivities.slice(0, 4).map((activity, idx) => (
                  <div
                    key={`${activity.event.id}-${idx}`}
                    className="flex items-center gap-2 text-sm"
                  >
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        activity.status === "going"
                          ? "bg-going/20 text-going"
                          : "bg-interested/20 text-interested"
                      }`}
                    >
                      {activity.status}
                    </span>
                    <span className="text-foreground">{activity.event.artist}</span>
                    <span className="text-muted">at {activity.event.venue}</span>
                  </div>
                ))}
                {friendActivities.length > 4 && (
                  <p className="text-xs text-muted">
                    +{friendActivities.length - 4} more events
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
