import { Tab, TableBody, TableHead, TableRow } from "@mui/material";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getLeaderboard, getSavedScore, Row } from "../../api/api";
import Layout from "../../layout";
import {
  Board,
  Cell,
  LevelTabs,
  PlayerRow,
  StyledTable,
  Text,
} from "./Leaderboard.style";

interface LeaderboardProps {
  levels: string[];
}

const scrollToRow = (row: HTMLTableRowElement | null) =>
  row?.scrollIntoView({ block: "nearest" });

function Leaderboard({ levels }: LeaderboardProps) {
  const { level = "" } = useParams();
  const [board, setBoard] = useState<{ level: string; rows: Row[] }>();
  const rows = board?.rows;

  useEffect(() => {
    let isCurrent = true;

    getLeaderboard(level).then((rows) => {
      if (isCurrent) setBoard({ level, rows });
    });

    return () => {
      isCurrent = false;
    };
  }, [level]);

  const saved = getSavedScore();
  const mine = saved?.level === board?.level ? saved : null;
  const isMine = (row: Row, idx: number) =>
    mine?.place === idx + 1 && mine.name === row.name;

  return (
    <Layout>
      <Board>
        <Text variant="h1">Leaderboard</Text>
        <LevelTabs value={level} variant="fullWidth" aria-label="level">
          {levels.map((option) => (
            <Tab
              key={option}
              label={option}
              value={option}
              component={Link}
              to={`/leaderboard/${option}`}
              replace
              disableRipple
            />
          ))}
        </LevelTabs>
        {rows?.length === 0 && <p>No scores yet, be the first!</p>}
        {rows && rows.length > 0 && (
          <StyledTable size="small">
            <TableHead>
              <TableRow>
                <Cell>Place</Cell>
                <Cell>Name</Cell>
                <Cell align="right">Score</Cell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row, idx) => (
                <PlayerRow
                  key={idx}
                  selected={isMine(row, idx)}
                  ref={isMine(row, idx) ? scrollToRow : null}
                >
                  <Cell>{idx + 1}</Cell>
                  <Cell>{row.name}</Cell>
                  <Cell align="right">{row.score}</Cell>
                </PlayerRow>
              ))}
              {mine && mine.place > rows.length && (
                <PlayerRow selected ref={scrollToRow}>
                  <Cell>{mine.place}</Cell>
                  <Cell>{mine.name}</Cell>
                  <Cell align="right">{mine.score}</Cell>
                </PlayerRow>
              )}
            </TableBody>
          </StyledTable>
        )}
      </Board>
    </Layout>
  );
}

export default Leaderboard;
