import { ChangeEvent, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getGame } from "../../api/api";
import Layout from "../../layout/Layout";
import { UserContext } from "../../providers/UserProvider";
import { resultQuote } from "../../utils/ResultQuote";
import { StyledDiv, Text, UserName } from "./Result.style";

function Result() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const { state, dispatch } = useContext(UserContext);
  const { questionCount, scoreCount } = state;
  const quote = resultQuote(scoreCount);
  const handleOnChange = ({ target }: ChangeEvent<HTMLInputElement>): void =>
    setUsername(target.value);

  useEffect(() => {
    if (questionCount !== 0) return;

    if (!sessionStorage.getItem("gameId")) {
      navigate("/");
      return;
    }

    getGame().then((response) => {
      if (response.questionCount === "25") {
        dispatch({ type: "resetNumbers", payload: response });
      } else {
        navigate(response.link);
      }
    });
  }, [dispatch, navigate, questionCount]);

  if (questionCount !== 25) return null;

  return (
    <Layout>
      <StyledDiv>
        <Text variant="h1">{quote}</Text>
        <Text variant="h1">Your final score is {scoreCount}</Text>
        <UserName
          variant="outlined"
          placeholder="Insert Name Here"
          value={username}
          onChange={handleOnChange}
        />
      </StyledDiv>
    </Layout>
  );
}

export default Result;
