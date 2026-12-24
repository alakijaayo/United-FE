import { styled, Typography, Grid, Button } from "@mui/material";

export const QuestionText = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "isShort",
})<{ isShort: boolean }>`
  font-weight: 800;
  text-align: center;
  font-size: clamp(
    18px,
    min(5vw, ${({ isShort }) => (isShort ? "8vh" : "5vh")}),
    55px
  );
`;

export const Option = styled(Button)`
  width: 250px;
  font-size: 15px;
  height: 60px;
  background: red;
  font-weight: 800;
  line-height: inherit;

  &:hover {
    background: black;
  }

  ${({ theme }) => theme.breakpoints.up("sm")} {
    width: 400px;
    font-size: 24px;
    height: 70px;
  }

  ${({ theme }) => theme.breakpoints.up("lg")} {
    width: 450px;
    font-size: 24px;
    height: 70px;
  }
`;

export const StyledGrid = styled(Grid)`
  text-align: center;
  width: 90%;

  ${({ theme }) => theme.breakpoints.up("md")} {
    padding-top: 24px;
    width: 100%;
  }
`;
