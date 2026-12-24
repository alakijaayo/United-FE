const inProduction = import.meta.env.PROD;
const url = inProduction
  ? "http://ec2-18-130-127-69.eu-west-2.compute.amazonaws.com"
  : "http://localhost:8080";

export const endGame = () => sessionStorage.removeItem("gameId");

const request = async (path: string, options?: RequestInit) => {
  const response = await fetch(url + path, options);

  if (response.status === 404) {
    endGame();
    window.location.assign("/");
    throw new Error("Game not found");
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

  return request(
    `${window.location.pathname}/${import.meta.env.MODE}/${gameId}`
  );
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
