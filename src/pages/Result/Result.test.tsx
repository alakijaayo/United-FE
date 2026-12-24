import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { getGame } from "../../api/api";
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
        </Routes>
      </UserProvider>
    </MemoryRouter>
  );

describe("Result", () => {
  beforeEach(() => {
    vi.mocked(getGame).mockReset();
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
});
