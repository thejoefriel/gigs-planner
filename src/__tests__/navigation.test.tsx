import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BottomNav } from "@/components/bottom-nav";

describe("BottomNav", () => {
  it("renders all navigation tabs", () => {
    render(<BottomNav activeTab="events" onTabChange={() => {}} />);

    expect(screen.getByRole("button", { name: /events/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /discover/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /travel/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /social/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /profile/i })).toBeInTheDocument();
  });

  it("highlights the active tab", () => {
    render(<BottomNav activeTab="events" onTabChange={() => {}} />);

    const eventsTab = screen.getByRole("button", { name: /events/i });
    expect(eventsTab).toHaveAttribute("data-active", "true");
  });

  it("calls onTabChange when a tab is clicked", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();
    render(<BottomNav activeTab="events" onTabChange={handleChange} />);

    await user.click(screen.getByRole("button", { name: /discover/i }));
    expect(handleChange).toHaveBeenCalledWith("discover");
  });
});
