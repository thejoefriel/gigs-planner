import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Integrations } from "@/components/integrations";
import { AppProvider } from "@/lib/context";

function renderWithProvider(ui: React.ReactElement) {
  return render(<AppProvider>{ui}</AppProvider>);
}

describe("Integrations", () => {
  it("renders DICE, Spotify, and Bandcamp connection options", () => {
    renderWithProvider(<Integrations />);

    expect(screen.getByRole("heading", { name: /dice/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /spotify/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /bandcamp/i })).toBeInTheDocument();
  });

  it("shows connect button for disconnected services", () => {
    renderWithProvider(<Integrations />);

    const connectButtons = screen.getAllByRole("button", { name: /connect/i });
    expect(connectButtons).toHaveLength(3);
  });

  it("toggles connection status on click", async () => {
    const user = userEvent.setup();
    renderWithProvider(<Integrations />);

    const connectButtons = screen.getAllByRole("button", { name: /connect/i });
    await user.click(connectButtons[0]); // Connect DICE

    expect(screen.getByText(/connected/i)).toBeInTheDocument();
  });

  it("shows service descriptions", () => {
    renderWithProvider(<Integrations />);

    expect(screen.getByText(/discover events and buy tickets/i)).toBeInTheDocument();
    expect(screen.getByText(/import your music taste/i)).toBeInTheDocument();
    expect(screen.getByText(/find underground artists/i)).toBeInTheDocument();
  });
});
