import { styled } from "@mui/material";

export const Wrapper = styled("div")`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 24px;
  padding: 24px;
  padding-bottom: 88px;
  box-sizing: border-box;
  min-height: calc(100vh - 56px);

  ${({ theme }) => theme.breakpoints.up("sm")} {
    min-height: calc(100vh - 64px);
  }
`;
