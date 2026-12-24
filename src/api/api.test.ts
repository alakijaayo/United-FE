import { endGame, getQuestion, getSavedScore, saveScore } from "./api";

const respond = (status: number, body: object = {}) =>
  new Response(JSON.stringify(body), { status });

const visit = (pathname: string) => {
  const assign = vi.fn();
  vi.stubGlobal("location", { pathname, assign });
  return assign;
};

describe("api", () => {
  beforeEach(() => {
    sessionStorage.setItem("gameId", "game-1");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    sessionStorage.clear();
  });

  test("It asks for a question using the level and game ID", async () => {
    visit("/easy");
    const fetch = vi.fn().mockResolvedValue(respond(200, { number: 7 }));
    vi.stubGlobal("fetch", fetch);

    const question = await getQuestion();

    expect(question).toEqual({ number: 7 });
    expect(fetch.mock.calls[0][0]).toMatch(/\/easy\/game-1$/);
  });

  test("It ends the game and goes home when the game isn't found", async () => {
    const assign = visit("/easy");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(respond(404)));

    await expect(getQuestion()).rejects.toThrow("Game not found");

    expect(assign).toHaveBeenCalledWith("/");
    expect(sessionStorage.getItem("gameId")).toBeNull();
  });

  test("It remembers the saved score until the game ends", async () => {
    visit("/result");
    const fetch = vi.fn().mockResolvedValue(respond(200, { place: 3 }));
    vi.stubGlobal("fetch", fetch);

    await saveScore("Ayo", 18, "easy");

    expect(fetch.mock.calls[0][0]).toMatch(/\/score\/game-1$/);
    expect(fetch.mock.calls[0][1].body).toBe('{"name":"Ayo"}');
    expect(getSavedScore()).toEqual({
      name: "Ayo",
      score: 18,
      level: "easy",
      place: 3,
    });

    endGame();
    expect(getSavedScore()).toBeNull();
  });

  describe("When the backend refuses the request", () => {
    test.each([
      ["back to their level if they switch level", "/hard", "3", "/easy"],
      ["back to question 25 if it isn't answered", "/hard", "25", "/easy"],
      ["to their results if the quiz is finished", "/easy", "25", "/result"],
    ])("It sends the player %s", async (_, page, questionCount, expected) => {
      const assign = visit(page);
      vi.stubGlobal(
        "fetch",
        vi
          .fn()
          .mockResolvedValueOnce(respond(409))
          .mockResolvedValueOnce(respond(200, { link: "/easy", questionCount }))
      );

      await expect(getQuestion()).rejects.toThrow("Game can't continue");

      expect(assign).toHaveBeenCalledWith(expected);
      expect(sessionStorage.getItem("gameId")).toBe("game-1");
    });
  });
});
