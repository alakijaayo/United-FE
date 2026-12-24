import { fireEvent, screen } from "@testing-library/react";
import { checkAnswer, getQuestion } from "../../api/api";
import { renderWithPageProviders } from "../../helpers/testing";
import Questions from "./Questions";

vi.mock("../../api/api");

const question = {
  number: 7,
  question: "Who wore number 7?",
  option_a: "Beckham",
  option_b: "Keane",
  option_c: "Scholes",
  option_d: "Neville",
  questionCount: "1",
  score: "0",
};

describe("Questions", () => {
  beforeEach(() => {
    vi.mocked(checkAnswer).mockReset().mockReturnValue(new Promise(() => {}));
  });

  test("It only sends one answer when an option is double-clicked", async () => {
    vi.mocked(getQuestion).mockResolvedValue(question);
    renderWithPageProviders(<Questions />);
    const option = await screen.findByText("Beckham");

    fireEvent.click(option);
    fireEvent.click(option);

    expect(checkAnswer).toHaveBeenCalledTimes(1);
    expect(checkAnswer).toHaveBeenCalledWith(7, "Beckham");
  });

  test("It ignores clicks before the question has loaded", () => {
    vi.mocked(getQuestion).mockReturnValue(new Promise(() => {}));
    renderWithPageProviders(<Questions />);

    fireEvent.click(screen.getByLabelText("option 1"));

    expect(checkAnswer).not.toHaveBeenCalled();
  });
});
