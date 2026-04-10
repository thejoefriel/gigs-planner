import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppProvider, useApp } from "@/lib/context";

function TestConsumer() {
  const { profile, setRSVP, likeArtist, dislikeArtist, setTravelCity, toggleService, swipedCount } = useApp();

  return (
    <div>
      <span data-testid="city">{profile.city}</span>
      <span data-testid="travelling">{profile.travellingTo ?? "none"}</span>
      <span data-testid="swiped">{swipedCount}</span>
      <span data-testid="liked-genres">{profile.likedGenres.join(",")}</span>
      <span data-testid="rsvp-e1">{profile.rsvps["e1"] ?? "none"}</span>
      <span data-testid="dice">{profile.connectedServices.dice ? "connected" : "disconnected"}</span>
      <button onClick={() => setRSVP("e1", "going")}>RSVP Going</button>
      <button onClick={() => setRSVP("e1", "interested")}>RSVP Interested</button>
      <button onClick={() => setRSVP("e1", null)}>RSVP Clear</button>
      <button onClick={() => likeArtist("a1", ["Post-Punk", "Indie"])}>Like Artist</button>
      <button onClick={() => dislikeArtist("a2")}>Dislike Artist</button>
      <button onClick={() => setTravelCity("Barcelona")}>Travel Barcelona</button>
      <button onClick={() => setTravelCity(null)}>Clear Travel</button>
      <button onClick={() => toggleService("dice")}>Toggle Dice</button>
    </div>
  );
}

function renderWithProvider() {
  return render(
    <AppProvider>
      <TestConsumer />
    </AppProvider>
  );
}

describe("AppContext", () => {
  it("provides default profile with London as city", () => {
    renderWithProvider();
    expect(screen.getByTestId("city")).toHaveTextContent("London");
  });

  it("starts with no travel destination", () => {
    renderWithProvider();
    expect(screen.getByTestId("travelling")).toHaveTextContent("none");
  });

  it("allows setting RSVP to going", async () => {
    const user = userEvent.setup();
    renderWithProvider();

    await user.click(screen.getByText("RSVP Going"));
    expect(screen.getByTestId("rsvp-e1")).toHaveTextContent("going");
  });

  it("allows setting RSVP to interested", async () => {
    const user = userEvent.setup();
    renderWithProvider();

    await user.click(screen.getByText("RSVP Interested"));
    expect(screen.getByTestId("rsvp-e1")).toHaveTextContent("interested");
  });

  it("allows clearing RSVP", async () => {
    const user = userEvent.setup();
    renderWithProvider();

    await user.click(screen.getByText("RSVP Going"));
    await user.click(screen.getByText("RSVP Clear"));
    expect(screen.getByTestId("rsvp-e1")).toHaveTextContent("none");
  });

  it("tracks liked artists and accumulates genres", async () => {
    const user = userEvent.setup();
    renderWithProvider();

    await user.click(screen.getByText("Like Artist"));
    expect(screen.getByTestId("liked-genres")).toHaveTextContent("Post-Punk,Indie");
    expect(screen.getByTestId("swiped")).toHaveTextContent("1");
  });

  it("increments swipe count on dislike", async () => {
    const user = userEvent.setup();
    renderWithProvider();

    await user.click(screen.getByText("Dislike Artist"));
    expect(screen.getByTestId("swiped")).toHaveTextContent("1");
  });

  it("sets travel city", async () => {
    const user = userEvent.setup();
    renderWithProvider();

    await user.click(screen.getByText("Travel Barcelona"));
    expect(screen.getByTestId("travelling")).toHaveTextContent("Barcelona");
  });

  it("clears travel city", async () => {
    const user = userEvent.setup();
    renderWithProvider();

    await user.click(screen.getByText("Travel Barcelona"));
    await user.click(screen.getByText("Clear Travel"));
    expect(screen.getByTestId("travelling")).toHaveTextContent("none");
  });

  it("toggles service connections", async () => {
    const user = userEvent.setup();
    renderWithProvider();

    expect(screen.getByTestId("dice")).toHaveTextContent("disconnected");
    await user.click(screen.getByText("Toggle Dice"));
    expect(screen.getByTestId("dice")).toHaveTextContent("connected");
    await user.click(screen.getByText("Toggle Dice"));
    expect(screen.getByTestId("dice")).toHaveTextContent("disconnected");
  });
});
