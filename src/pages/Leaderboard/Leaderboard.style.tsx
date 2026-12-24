import {
  styled,
  Table,
  TableCell,
  TableRow,
  Tabs,
  Typography,
} from "@mui/material";

export const Text = styled(Typography)`
  font-weight: 800;
  font-size: 24px;
  text-align: center;

  ${({ theme }) => theme.breakpoints.up("md")} {
    font-size: 55px;
  }
`;

export const Board = styled("div")`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  width: 100%;
`;

export const LevelTabs = styled(Tabs)`
  width: 100%;
  max-width: 600px;

  .MuiTab-root {
    font-weight: 800;
  }

  .MuiTab-root.Mui-selected {
    color: red;
  }

  .MuiTabs-indicator {
    background: red;
  }
`;

export const StyledTable = styled(Table)`
  max-width: 600px;
`;

export const PlayerRow = styled(TableRow)`
  scroll-margin: 100px;

  &.Mui-selected,
  &.Mui-selected:hover {
    background: red;
  }

  &.Mui-selected td {
    color: white;
    font-weight: 800;
  }
`;

export const Cell = styled(TableCell)`
  font-size: 16px;

  &.MuiTableCell-body {
    overflow-wrap: anywhere;
  }

  ${({ theme }) => theme.breakpoints.up("md")} {
    font-size: 20px;
  }
`;
