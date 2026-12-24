import { Button, styled, TextField, Typography } from "@mui/material";

export const Text = styled(Typography)`
  margin: 1rem;
  font-weight: 800;
  font-size: 24px;
  text-align: center;

  ${({ theme }) => theme.breakpoints.up("md")} {
    font-size: 55px;
  }
`;

export const UserName = styled(TextField)`
  width: 350px;
  max-width: 100%;
`;

export const NameForm = styled("form")`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  width: 100%;
  margin-top: 1rem;
`;

export const SaveButton = styled(Button)`
  width: 250px;
  height: 60px;
  background: red;
  font-size: 24px;
  font-weight: 800;

  &:hover {
    background: black;
  }
`;

export const StyledDiv = styled("div")`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`;
