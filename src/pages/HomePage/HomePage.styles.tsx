import { Grid, styled, Typography, Button } from "@mui/material";

export const Content = styled("div")`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  gap: 24px;
  min-height: calc(100vh - 160px);

  ${({ theme }) => theme.breakpoints.up("sm")} {
    min-height: calc(100vh - 176px);
  }
`;

export const Text = styled(Typography)`
  font-weight: 800;
  font-size: 24px;
  text-align: center;

  ${({ theme }) => theme.breakpoints.up("md")} {
    font-size: 55px;
  }
`;

export const StyledGrid = styled(Grid)`
  width: 100%;
  text-align: center;
  justify-content: center;
  align-items: center;
  padding: 24px;
`;

export const StyledButton = styled(Button)`
  width: 250px;
  height: 70px;
  background: red;
  font-size: 24px;
  font-weight: 800;
  line-height: inherit;

  &:hover {
    background: black;
  }

  ${({ theme }) => theme.breakpoints.up("sm")} {
    width: 300px;
  }

  ${({ theme }) => theme.breakpoints.up("lg")} {
    width: 350px;
  }
`;
