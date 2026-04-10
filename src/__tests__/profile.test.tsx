import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProfilePage } from "@/components/profile-page";
import { AppProvider } from "@/lib/context";

function renderWithProvider(ui: React.ReactElement) {
  return render(<AppProvider>{ui}</AppProvider>);
}

describe("ProfilePage", () => {
  it("renders user name and city", () => {
    renderWithProvider(<ProfilePage />);

    expect(screen.getByText(/london/i)).toBeInTheDocument();
  });

  it("shows taste profile section", () => {
    renderWithProvider(<ProfilePage />);

    expect(screen.getByRole("heading", { name: /your taste/i })).toBeInTheDocument();
  });

  it("shows swiped count", () => {
    renderWithProvider(<ProfilePage />);

    expect(screen.getByTestId("swiped-count")).toBeInTheDocument();
  });

  it("shows connected services section", () => {
    renderWithProvider(<ProfilePage />);

    expect(screen.getByText(/connections/i)).toBeInTheDocument();
  });

  it("displays empty state when no genres liked yet", () => {
    renderWithProvider(<ProfilePage />);

    expect(screen.getByText(/start swiping/i)).toBeInTheDocument();
  });
});
