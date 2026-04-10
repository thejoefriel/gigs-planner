import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SwipeDiscovery } from "@/components/swipe-discovery";
import { AppProvider } from "@/lib/context";

function renderWithProvider(ui: React.ReactElement) {
  return render(<AppProvider>{ui}</AppProvider>);
}

describe("SwipeDiscovery", () => {
  it("renders the current card with artist name", () => {
    renderWithProvider(<SwipeDiscovery />);

    // Should show the first swipe card
    expect(screen.getByTestId("swipe-card")).toBeInTheDocument();
  });

  it("shows like and dislike buttons", () => {
    renderWithProvider(<SwipeDiscovery />);

    expect(screen.getByRole("button", { name: /nope/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /into it/i })).toBeInTheDocument();
  });

  it("advances to next card on like", async () => {
    const user = userEvent.setup();
    renderWithProvider(<SwipeDiscovery />);

    const firstCardName = screen.getByTestId("swipe-card-name").textContent;
    await user.click(screen.getByRole("button", { name: /into it/i }));
    const secondCardName = screen.getByTestId("swipe-card-name").textContent;

    expect(firstCardName).not.toBe(secondCardName);
  });

  it("advances to next card on dislike", async () => {
    const user = userEvent.setup();
    renderWithProvider(<SwipeDiscovery />);

    const firstCardName = screen.getByTestId("swipe-card-name").textContent;
    await user.click(screen.getByRole("button", { name: /nope/i }));
    const secondCardName = screen.getByTestId("swipe-card-name").textContent;

    expect(firstCardName).not.toBe(secondCardName);
  });

  it("shows genre tags on the card", () => {
    renderWithProvider(<SwipeDiscovery />);

    expect(screen.getByTestId("swipe-card-genres")).toBeInTheDocument();
  });

  it("shows completion message when all cards are swiped", async () => {
    const user = userEvent.setup();
    renderWithProvider(<SwipeDiscovery />);

    // Swipe through all cards
    for (let i = 0; i < 18; i++) {
      const btn = screen.queryByRole("button", { name: /into it/i });
      if (btn) await user.click(btn);
    }

    expect(screen.getByText(/all caught up/i)).toBeInTheDocument();
  });
});
