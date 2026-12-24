export interface Row {
  name: string;
  score: number;
}

interface SavedScore extends Row {
  level: string;
  place: number;
}

const inProduction = import.meta.env.PROD;
const url = inProduction
  ? "https://ee6z5y7lfbknsyhomemgwsbmaa0fsqwh.lambda-url.eu-west-2.on.aws"
  : "http://localhost:8080";

export const endGame = () => {
  sessionStorage.removeItem("gameId");
  sessionStorage.removeItem("savedScore");
};

const resumeGame = async () => {
  const { link, questionCount } = await getGame();
  const isFinished =
    link === window.location.pathname && questionCount === "25";

  window.location.assign(isFinished ? "/result" : link);
};

const request = async (path: string, options?: RequestInit) => {
  const response = await fetch(url + path, options);

  if (response.status === 404) {
    endGame();
    window.location.assign("/");
    throw new Error("Game not found");
  }

  if (response.status === 409) {
    await resumeGame();
    throw new Error("Game can't continue from this page");
  }

  return await response.json();
};

const getGameId = async (): Promise<string> => {
  const savedId = sessionStorage.getItem("gameId");
  if (savedId) return savedId;

  const { gameId } = await request("/start", { method: "POST" });
  sessionStorage.setItem("gameId", gameId);
  return gameId;
};

export const getQuestion = async () => {
  const gameId = await getGameId();

  return request(`${window.location.pathname}/${gameId}`);
};

export const getGame = () =>
  request(`/game/${sessionStorage.getItem("gameId")}`);

export const checkAnswer = async (
  questionNumber: number | null,
  answer: string
) => {
  const gameId = await getGameId();

  return request(`/checkAnswer/${gameId}`, {
    method: "POST",
    body: JSON.stringify({
      number: questionNumber,
      userChoice: answer,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const getLeaderboard = (level: string): Promise<Row[]> =>
  request(`/leaderboard/${level}`);

export const getSavedScore = (): SavedScore | null =>
  JSON.parse(sessionStorage.getItem("savedScore") ?? "null");

export const saveScore = async (name: string, score: number, level: string) => {
  const gameId = await getGameId();

  const { place } = await request(`/score/${gameId}`, {
    method: "POST",
    body: JSON.stringify({ name }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  sessionStorage.setItem(
    "savedScore",
    JSON.stringify({ name, score, level, place })
  );
};
