import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EventCard } from "@/components/event-card";
import { AppProvider } from "@/lib/context";
import { mockEvents } from "@/lib/mock-data";

function renderWithProvider(ui: React.ReactElement) {
  return render(<AppProvider>{ui}</AppProvider>);
}

describe("EventCard", () => {
  const event = mockEvents[0]; // Fontaines D.C. at Brixton

  it("renders event title, artist, venue, and date", () => {
    renderWithProvider(<EventCard event={event} />);

    expect(screen.getByText("Fontaines D.C.")).toBeInTheDocument();
    expect(screen.getByText("O2 Academy Brixton")).toBeInTheDocument();
    expect(screen.getByText("£35")).toBeInTheDocument();
  });

  it("renders event type badge", () => {
    renderWithProvider(<EventCard event={event} />);

    expect(screen.getByText("gig")).toBeInTheDocument();
  });

  it("renders genre tags", () => {
    renderWithProvider(<EventCard event={event} />);

    expect(screen.getByText("Post-Punk")).toBeInTheDocument();
    expect(screen.getByText("Indie")).toBeInTheDocument();
  });

  it("shows interested button and toggles on click", async () => {
    const user = userEvent.setup();
    renderWithProvider(<EventCard event={event} />);

    const interestedBtn = screen.getByRole("button", { name: /interested/i });
    expect(interestedBtn).toBeInTheDocument();

    await user.click(interestedBtn);
    expect(interestedBtn).toHaveAttribute("data-active", "true");
  });

  it("shows going button and toggles on click", async () => {
    const user = userEvent.setup();
    renderWithProvider(<EventCard event={event} />);

    const goingBtn = screen.getByRole("button", { name: /going/i });
    expect(goingBtn).toBeInTheDocument();

    await user.click(goingBtn);
    expect(goingBtn).toHaveAttribute("data-active", "true");
  });

  it("shows friends who are interested", () => {
    renderWithProvider(<EventCard event={event} />);

    expect(screen.getByText(/Alex/)).toBeInTheDocument();
    expect(screen.getByText(/Sam/)).toBeInTheDocument();
  });

  it("shows friends who are going", () => {
    renderWithProvider(<EventCard event={event} />);

    expect(screen.getByText(/Jordan/)).toBeInTheDocument();
  });
});
