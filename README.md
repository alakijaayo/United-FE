# United Quiz: Frontend

A Manchester United quiz. Pick a level, answer 25 questions and get your name on the leaderboard.

**Play it:** http://unitedfebucket.s3-website.eu-west-2.amazonaws.com

The API is in [United-BE](https://github.com/alakijaayo/United-BE).

## Built with

React, TypeScript, Vite, MUI and React Router. Tested with Vitest and React Testing Library.

## Run it locally

1. Start the backend on port 8080 (see the United-BE README).
2. Install and start the frontend:

```bash
npm install
npm start
```

3. Open http://localhost:3000. The backend only accepts local requests from port 3000.

## Commands

| Command | What it does |
|---|---|
| `npm start` | Runs the app on port 3000 |
| `npm test` | Runs the tests once |
| `npm run build` | Checks types and builds into `build` |
| `npm run preview` | Serves the last build locally |

## Pages

| Address | Page |
|---|---|
| `/` | Pick a level (this also ends the current game) |
| `/easy`, `/medium`, `/hard` | Questions |
| `/correct`, `/incorrect` | Result of the last answer |
| `/result` | Final score, and save your name |
| `/leaderboard/:level` | Top 20 for a level |

## How it works

- `src/api/api.ts` makes every call to the backend.
- The game ID is kept in `sessionStorage`, so refreshing carries on the same game.
- If the backend doesn't know the game (404), the player goes to the home page. If a request doesn't fit the game (409), they go back to their question or results.

## Deployment

Pushing to `main` runs `buildspec.yml` in AWS CodeBuild, which tests, builds and deploys the site to S3. If a change needs a new endpoint, deploy United-BE first.
