import { Grid } from "@mui/material";
import { useContext, useEffect } from "react";
import { endGame } from "../../api/api";
import Layout from "../../layout";
import { UserContext } from "../../providers/UserProvider";
import { Content, StyledGrid, Text, StyledButton } from "./HomePage.styles";

interface HomePageProps {
  levels: string[];
}

function HomePage({ levels }: HomePageProps) {
  const { dispatch } = useContext(UserContext);

  useEffect(() => {
    endGame();
    dispatch({
      type: "resetNumbers",
      payload: { score: "0", questionCount: "0" },
    });
  }, [dispatch]);

  return (
    <Layout>
      <Content>
        <Text variant="h3">Welcome to the Manchester United Quiz</Text>
        <Text variant="h3">
          A quiz about the greatest football team in the world!
        </Text>
        <Text variant="h3">Please choose your difficulty:</Text>
        <StyledGrid container rowSpacing={{ xs: 3, md: 6 }}>
          {levels.map((level, idx) => (
            <Grid key={`${level}-${idx}`} size={{ xs: 12, md: 4 }}>
              <StyledButton variant="contained" disableRipple href={level}>
                {level}
              </StyledButton>
            </Grid>
          ))}
        </StyledGrid>
      </Content>
    </Layout>
  );
}

export default HomePage;
