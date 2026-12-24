import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { getLeaderboard, getSavedScore } from "../../api/api";
import UserProvider from "../../providers/UserProvider";
import Leaderboard from "./Leaderboard";

vi.mock("../../api/api");

const visitLeaderboard = (level: string) =>
  render(
    <MemoryRouter initialEntries={[`/leaderboard/${level}`]}>
      <UserProvider>
        <Routes>
          <Route
            path="/leaderboard/:level"
            element={<Leaderboard levels={["easy", "medium", "hard"]} />}
          />
        </Routes>
      </UserProvider>
    </MemoryRouter>
  );

const saved = { name: "Ayo", score: 18, level: "easy", place: 2 };

const scrollIntoView = vi.fn();

describe("Leaderboard", () => {
  beforeEach(() => {
    Element.prototype.scrollIntoView = scrollIntoView.mockReset();
    vi.mocked(getSavedScore).mockReset().mockReturnValue(null);
    vi.mocked(getLeaderboard)
      .mockReset()
      .mockResolvedValue([
        { name: "Alex", score: 22 },
        { name: "Ayo", score: 18 },
      ]);
  });

  test("It shows the scores for the level", async () => {
    visitLeaderboard("medium");

    expect(await screen.findByText("Alex")).toBeInTheDocument();
    expect(getLeaderboard).toHaveBeenCalledWith("medium");
  });

  test("It highlights the player's row", async () => {
    vi.mocked(getSavedScore).mockReturnValue(saved);
    visitLeaderboard("easy");

    const mine = (await screen.findByText("Ayo")).closest("tr");
    expect(mine).toHaveClass("Mui-selected");
    expect(scrollIntoView.mock.contexts).toEqual([mine]);
    expect(screen.getByText("Alex").closest("tr")).not.toHaveClass(
      "Mui-selected"
    );
  });

  test("It adds the player underneath when they're outside the top 20", async () => {
    vi.mocked(getSavedScore).mockReturnValue({
      ...saved,
      name: "Sam",
      place: 26,
    });
    visitLeaderboard("easy");

    const mine = (await screen.findByText("Sam")).closest("tr");
    expect(mine).toHaveTextContent("26Sam18");
    expect(mine).toHaveClass("Mui-selected");
  });

  test("It doesn't highlight anyone on another level", async () => {
    vi.mocked(getSavedScore).mockReturnValue(saved);
    visitLeaderboard("hard");

    expect((await screen.findByText("Ayo")).closest("tr")).not.toHaveClass(
      "Mui-selected"
    );
  });

  test("It says when there are no scores", async () => {
    vi.mocked(getLeaderboard).mockResolvedValue([]);
    visitLeaderboard("easy");

    expect(await screen.findByText(/No scores yet/)).toBeInTheDocument();
  });

  test("It switches level from the tabs", async () => {
    visitLeaderboard("easy");
    await screen.findByText("Alex");
    vi.mocked(getLeaderboard).mockResolvedValue([{ name: "Sam", score: 9 }]);

    fireEvent.click(screen.getByRole("tab", { name: "hard" }));

    expect(await screen.findByText("Sam")).toBeInTheDocument();
    expect(getLeaderboard).toHaveBeenLastCalledWith("hard");
    expect(screen.getByRole("tab", { name: "hard" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
  });

  test("It ignores a slow answer for a level they've left", async () => {
    let answerEasy = (_: { name: string; score: number }[]) => {};
    vi.mocked(getLeaderboard)
      .mockReturnValueOnce(new Promise((resolve) => (answerEasy = resolve)))
      .mockResolvedValueOnce([{ name: "Sam", score: 9 }]);
    visitLeaderboard("easy");

    fireEvent.click(screen.getByRole("tab", { name: "hard" }));
    await screen.findByText("Sam");
    await act(async () => answerEasy([{ name: "Alex", score: 22 }]));

    expect(screen.getByText("Sam")).toBeInTheDocument();
    expect(screen.queryByText("Alex")).not.toBeInTheDocument();
  });
});
