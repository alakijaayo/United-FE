import { Grid, styled, Typography, Button } from "@mui/material";

export const Text = styled(Typography)`
  font-weight: 800;
  font-size: 24px;
  text-align: center;

  ${({ theme }) => theme.breakpoints.up("md")} {
    font-size: 60px;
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
