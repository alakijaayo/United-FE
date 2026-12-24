import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { getGame, getSavedScore, saveScore } from "../../api/api";
import UserProvider from "../../providers/UserProvider";
import Result from "./Result";

vi.mock("../../api/api");

const visitResult = () =>
  render(
    <MemoryRouter initialEntries={["/result"]}>
      <UserProvider>
        <Routes>
          <Route path="/" element={<p>Home page</p>} />
          <Route path="/easy" element={<p>Easy question</p>} />
          <Route path="/result" element={<Result />} />
          <Route path="/leaderboard/easy" element={<p>Easy leaderboard</p>} />
        </Routes>
      </UserProvider>
    </MemoryRouter>
  );

describe("Result", () => {
  beforeEach(() => {
    vi.mocked(getGame).mockReset();
    vi.mocked(getSavedScore).mockReset().mockReturnValue(null);
    vi.mocked(saveScore).mockReset();
    sessionStorage.setItem("gameId", "game-1");
  });

  afterEach(() => sessionStorage.clear());

  test("It goes to the home page when no game has been played", async () => {
    sessionStorage.clear();
    visitResult();

    expect(await screen.findByText("Home page")).toBeInTheDocument();
    expect(getGame).not.toHaveBeenCalled();
  });

  test("It goes back to the question when the quiz isn't finished", async () => {
    vi.mocked(getGame).mockResolvedValue({
      questionCount: "3",
      score: "2",
      link: "/easy",
    });
    visitResult();

    expect(await screen.findByText("Easy question")).toBeInTheDocument();
  });

  test("It shows the score when the quiz is finished", async () => {
    vi.mocked(getGame).mockResolvedValue({
      questionCount: "25",
      score: "18",
      link: "/easy",
    });
    visitResult();

    expect(await screen.findByText("Your final score is 18")).toBeInTheDocument();
  });

  describe("Saving the score", () => {
    beforeEach(() => {
      vi.mocked(getGame).mockResolvedValue({
        questionCount: "25",
        score: "18",
        link: "/easy",
      });
    });

    test("It saves once and goes to the leaderboard", async () => {
      vi.mocked(saveScore).mockResolvedValue();
      visitResult();

      const name = await screen.findByPlaceholderText("Insert Name Here");
      fireEvent.change(name, { target: { value: " Ayo " } });
      const button = screen.getByText("Save score");
      fireEvent.click(button);
      fireEvent.click(button);

      expect(await screen.findByText("Easy leaderboard")).toBeInTheDocument();
      expect(saveScore).toHaveBeenCalledTimes(1);
      expect(saveScore).toHaveBeenCalledWith("Ayo", 18, "easy");
    });

    test("It doesn't save a blank name", async () => {
      visitResult();

      const name = await screen.findByPlaceholderText("Insert Name Here");
      fireEvent.change(name, { target: { value: "   " } });

      expect(screen.getByText("Save score")).toBeDisabled();
    });

    test("It links to the leaderboard once the score is saved", async () => {
      vi.mocked(getSavedScore).mockReturnValue({
        name: "Ayo",
        score: 18,
        level: "easy",
        place: 3,
      });
      visitResult();

      await screen.findByText("Your final score is 18");
      expect(
        screen.getAllByText("Leaderboard").pop()
      ).toHaveAttribute("href", "/leaderboard/easy");
      expect(
        screen.queryByPlaceholderText("Insert Name Here")
      ).not.toBeInTheDocument();
    });
  });
});
