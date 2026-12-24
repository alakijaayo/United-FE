const quotes = [
  { maxScore: 5, quote: "Are you a Liverpool fan in disguise?" },
  { maxScore: 10, quote: "As good as the David Bellion signing" },
  { maxScore: 15, quote: "A decent United signing" },
  { maxScore: 20, quote: "A quality United signing" },
  { maxScore: 25, quote: "A true United Legend" },
];

export const resultQuote = (score: number) =>
  quotes.find(({ maxScore }) => score <= maxScore)?.quote;
