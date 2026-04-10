import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TravelMode } from "@/components/travel-mode";
import { AppProvider } from "@/lib/context";

function renderWithProvider(ui: React.ReactElement) {
  return render(<AppProvider>{ui}</AppProvider>);
}

describe("TravelMode", () => {
  it("renders city selection when no city is selected", () => {
    renderWithProvider(<TravelMode />);

    expect(screen.getByText(/where are you heading/i)).toBeInTheDocument();
    expect(screen.getByText("Barcelona")).toBeInTheDocument();
    expect(screen.getByText("Berlin")).toBeInTheDocument();
    expect(screen.getByText("Paris")).toBeInTheDocument();
  });

  it("shows events for selected city", async () => {
    const user = userEvent.setup();
    renderWithProvider(<TravelMode />);

    await user.click(screen.getByText("Barcelona"));

    expect(screen.getByText(/barcelona/i)).toBeInTheDocument();
    expect(screen.getByText(/Primavera Sound/i)).toBeInTheDocument();
  });

  it("allows clearing the travel destination", async () => {
    const user = userEvent.setup();
    renderWithProvider(<TravelMode />);

    await user.click(screen.getByText("Barcelona"));
    await user.click(screen.getByRole("button", { name: /back to cities/i }));

    expect(screen.getByText(/where are you heading/i)).toBeInTheDocument();
  });
});
