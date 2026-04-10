import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppShell } from "@/components/app-shell";
import { AppProvider } from "@/lib/context";

function renderWithProvider() {
  return render(
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

describe("AppShell", () => {
  it("renders the header with app name", () => {
    renderWithProvider();
    expect(screen.getByText("gigs")).toBeInTheDocument();
  });

  it("renders the bottom navigation", () => {
    renderWithProvider();
    expect(screen.getByRole("button", { name: /events/i })).toBeInTheDocument();
  });

  it("shows events tab by default", () => {
    renderWithProvider();
    // Events tab should be active
    expect(screen.getByRole("button", { name: /events/i })).toHaveAttribute("data-active", "true");
  });

  it("switches to discover tab on click", async () => {
    const user = userEvent.setup();
    renderWithProvider();

    await user.click(screen.getByRole("button", { name: /discover/i }));
    expect(screen.getByRole("button", { name: /discover/i })).toHaveAttribute("data-active", "true");
    expect(screen.getByText(/build your taste/i)).toBeInTheDocument();
  });

  it("switches to travel tab on click", async () => {
    const user = userEvent.setup();
    renderWithProvider();

    await user.click(screen.getByRole("button", { name: /travel/i }));
    expect(screen.getByText(/where are you heading/i)).toBeInTheDocument();
  });

  it("switches to social tab on click", async () => {
    const user = userEvent.setup();
    renderWithProvider();

    await user.click(screen.getByRole("button", { name: /social/i }));
    expect(screen.getByText(/friend activity/i)).toBeInTheDocument();
  });

  it("switches to profile tab on click", async () => {
    const user = userEvent.setup();
    renderWithProvider();

    await user.click(screen.getByRole("button", { name: /profile/i }));
    expect(screen.getByTestId("swiped-count")).toBeInTheDocument();
  });

  it("shows event filter buttons on events tab", () => {
    renderWithProvider();
    expect(screen.getByRole("button", { name: /all/i })).toBeInTheDocument();
  });
});
