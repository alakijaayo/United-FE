import { Route, Routes } from "react-router";
import Answer from "../pages/Answer";
import HomePage from "../pages/HomePage";
import Leaderboard from "../pages/Leaderboard";
import Questions from "../pages/Questions";
import Result from "../pages/Result";

function Router() {
  const questionRoutes = ["easy", "medium", "hard"];
  const answerRoutes = ["/correct", "/incorrect"];

  return (
    <Routes>
      <Route path="/" element={<HomePage levels={questionRoutes} />} />
      {questionRoutes.map((path) => (
        <Route key={`${path}`} path={path} element={<Questions />} />
      ))}
      {answerRoutes.map((path) => (
        <Route key={`${path}`} path={path} element={<Answer />} />
      ))}
      <Route path="/result" element={<Result />} />
      <Route
        path="/leaderboard/:level"
        element={<Leaderboard levels={questionRoutes} />}
      />
    </Routes>
  );
}

export default Router;
