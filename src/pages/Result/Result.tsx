import { ChangeEvent, SubmitEvent, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getGame, getSavedScore, saveScore } from "../../api/api";
import Layout from "../../layout/Layout";
import { UserContext } from "../../providers/UserProvider";
import { resultQuote } from "../../utils/ResultQuote";
import { NameForm, SaveButton, StyledDiv, Text, UserName } from "./Result.style";

function Result() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const { state, dispatch } = useContext(UserContext);
  const { questionCount, scoreCount, route } = state;
  const leaderboard = `/leaderboard${route}`;
  const quote = resultQuote(scoreCount);
  const handleOnChange = ({ target }: ChangeEvent<HTMLInputElement>): void =>
    setUsername(target.value);

  const handleSave = (event: SubmitEvent) => {
    event.preventDefault();
    setIsSaving(true);

    saveScore(username.trim(), scoreCount, route.slice(1))
      .then(() => navigate(leaderboard))
      .finally(() => setIsSaving(false));
  };

  useEffect(() => {
    if (questionCount !== 0) return;

    if (!sessionStorage.getItem("gameId")) {
      navigate("/");
      return;
    }

    getGame().then((response) => {
      if (response.questionCount === "25") {
        dispatch({ type: "setLink", payload: response });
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
        {getSavedScore() ? (
          <SaveButton variant="contained" disableRipple href={leaderboard}>
            Leaderboard
          </SaveButton>
        ) : (
          <NameForm onSubmit={handleSave}>
            <UserName
              variant="outlined"
              placeholder="Insert Name Here"
              value={username}
              onChange={handleOnChange}
              slotProps={{ htmlInput: { maxLength: 20 } }}
            />
            <SaveButton
              type="submit"
              variant="contained"
              disableRipple
              disabled={isSaving || !username.trim()}
            >
              Save score
            </SaveButton>
          </NameForm>
        )}
      </StyledDiv>
    </Layout>
  );
}

export default Result;
