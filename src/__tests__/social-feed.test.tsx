import { render, screen } from "@testing-library/react";
import { SocialFeed } from "@/components/social-feed";
import { AppProvider } from "@/lib/context";

function renderWithProvider(ui: React.ReactElement) {
  return render(<AppProvider>{ui}</AppProvider>);
}

describe("SocialFeed", () => {
  it("renders a list of friend activities", () => {
    renderWithProvider(<SocialFeed />);

    expect(screen.getByText(/friend activity/i)).toBeInTheDocument();
  });

  it("shows friends with their avatars", () => {
    renderWithProvider(<SocialFeed />);

    expect(screen.getByText("Alex")).toBeInTheDocument();
    expect(screen.getByText("Jordan")).toBeInTheDocument();
  });

  it("shows which events friends are interested in or going to", () => {
    renderWithProvider(<SocialFeed />);

    const interestedBadges = screen.getAllByText("interested");
    expect(interestedBadges.length).toBeGreaterThan(0);
  });
});
