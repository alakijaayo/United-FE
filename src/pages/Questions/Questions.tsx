import { Grid } from "@mui/material";
import { useContext, useEffect, useState } from "react";
import { checkAnswer, getQuestion } from "../../api/api";
import Layout from "../../layout";
import Question from "../../models/Question";
import { UserContext } from "../../providers/UserProvider";
import { QuestionText, StyledGrid, Option } from "./Questions.style";
import { useNavigate } from "react-router";

function Questions() {
  const history = useNavigate();
  const { dispatch } = useContext(UserContext);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [question, setQuestion] = useState<Question>({
    number: null,
    question: "",
    option_a: "",
    option_b: "",
    option_c: "",
    option_d: "",
  });

  useEffect(() => {
    getQuestion().then((response) => {
      dispatch({
        type: "setLink",
        payload: { link: window.location.pathname },
      });
      dispatch({ type: "resetNumbers", payload: response });
      setQuestion({
        number: response.number,
        question: response.question,
        option_a: response.option_a,
        option_b: response.option_b,
        option_c: response.option_c,
        option_d: response.option_d,
      });
    });
  }, [dispatch]);

  const handleOnClick = (option: string) => {
    if (hasAnswered || question.number === null) return;
    setHasAnswered(true);

    checkAnswer(question.number, option).then((response) => {
      if (response.url === "/correct") {
        dispatch({ type: "incrementScore", payload: response });
      } else {
        dispatch({ type: "correctAnswer", payload: response });
      }
      history(response.url);
    });
  };

  const {
    question: nextQuestion,
    option_a,
    option_b,
    option_c,
    option_d,
  } = question;

  const answer = [option_a, option_b, option_c, option_d];

  return (
    <Layout>
      {question && (
        <>
          <QuestionText
            aria-label="question"
            variant="h3"
            isShort={nextQuestion.length <= 80}
          >
            {nextQuestion}
          </QuestionText>
          <StyledGrid container rowSpacing={{ xs: 2, md: "8vh" }} spacing={2}>
            {answer.map((answers, idx) => (
              <Grid size={{ xs: 12, md: 6 }} key={`option ${idx + 1}`}>
                <Option
                  aria-label={`option ${idx + 1}`}
                  variant="contained"
                  disableRipple
                  onClick={() => handleOnClick(answers)}
                >
                  {answers}
                </Option>
              </Grid>
            ))}
          </StyledGrid>
        </>
      )}
    </Layout>
  );
}

export default Questions;
