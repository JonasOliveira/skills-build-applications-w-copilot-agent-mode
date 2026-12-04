# OctoFit Tracker architecture

OctoFit Tracker is a three-tier application for a school fitness program. The starter code includes API contracts and intentionally incomplete implementation points so you can use GitHub Copilot agent mode in a test-driven loop.

![Three-tier OctoFit architecture](../.github/images/octofit-architecture.svg)

## Tier boundaries

- **Presentation tier**: React 19, Vite, React Router, Bootstrap, and a shared API client in `octofit-tracker/frontend/src`.
- **Logic tier**: Express and TypeScript routes/services in `octofit-tracker/backend/src` expose `/api/*` behavior on port `8000`.
- **Data tier**: Mongoose models and seed data in `octofit-tracker/backend/src/models` and `src/scripts/seed.ts` persist to MongoDB on port `27017`.

## Ports and environment rules

- MongoDB: `27017`
- Express API: `8000`
- Vite frontend: `5173`
- The browser calls relative `/api` paths. Vite proxies them to `http://localhost:8000`, so the unauthenticated API port stays private in Codespaces. `VITE_API_BASE_URL` can override the base URL.

## API contract

| Capability | Method and path | Expected behavior |
| --- | --- | --- |
| Activity tracking | `GET /api/activities`, `POST /api/activities` | List and create valid activity records. POST accepts `userId`, `teamId`, `type`, and `minutes`; `userId` and `teamId` must be well-formed IDs for an existing user and team; otherwise respond with a deliberate 4xx (never a 500 from a cast error). A created activity stores the submitted `user`, `team`, `type`, and `minutes` plus computed `points` and `occurredAt`. |
| Teams | `GET /api/teams`, `POST /api/teams` | List and create teams with members. Created and listed teams keep the submitted `name` and `mascot`. Reject a team without a name with `400`. |
| Leaderboard | `GET /api/leaderboard` | Return teams ordered by the sum of their activity points, highest first. Each entry has `teamName`, `totalPoints`, and a 1-based `rank`. |
| Workout suggestions | `GET /api/workouts/suggestions/:userEmail` | Recommend workouts from recent activity patterns for the matching seeded user's email address. The first suggestion's `focus` matches that user's goal or recent activity, with a `reason` explaining why. An email with no matching user returns a deliberate 4xx (for example, `404`). |

## Implementation decisions

Record your plan here before editing code.

- Presentation tier decision: Keep the React routes and capability components thin; use `src/api/client.ts` for API URL construction and fetch behavior. Render accessible loading, success, empty, and error states in each capability view.
- Logic tier decision: Keep Express routes under `/api/` and put data-dependent behavior in explicit service functions. Return deliberate 4xx responses for invalid input and avoid exposing server-side cast errors as 500 responses.
- Data tier decision: Define Mongoose validation and defaults in the model schemas, centralize MongoDB connection configuration, and use idempotent upserts plus membership reconciliation in the seed script.
- Activity tracking approach: Validate user and team references as well-formed ObjectIds that exist before creating an activity. Store the submitted user, team, type, and minutes, with positive computed points and an occurred-at timestamp.
- Team management approach: Require a team name and mascot, default members to an empty array, and accept valid existing member IDs when creating or listing teams.
- Leaderboard approach: Aggregate activity points by team, sort totals from highest to lowest, assign 1-based ranks, and return `teamName`, `totalPoints`, and `rank`.
- Workout suggestions approach: Find the user by email, derive the user's goal or recent activity focus, select matching workout fixtures, and include a reason that references the matching goal or activity.

## Test plan

Record the commands you run and what each failure means.

- Data-tier command: `npm run test:data --prefix octofit-tracker/backend`
  - Result: 4 of 5 tests fail because required Mongoose validation is missing for User, Team, Activity, and Workout fields.
  - Meaning: Implement or complete the data-tier schemas before logic-tier behavior.
- API command: `npm run test:api --prefix octofit-tracker/backend`
  - Result: 4 of 4 tests fail. Activity and team creation are not implemented (501), leaderboard aggregation is empty, and workout suggestions omit their reason.
  - Meaning: Implement the data models first, then add routes and service behavior for the four API capabilities.
- Frontend command: `npm test --prefix octofit-tracker/frontend`
  - Result: 15 of 15 tests fail because the capability components remain placeholders and do not fetch or render API data.
  - Meaning: Implement the shared fetch behavior and each route's loading, success, empty, and accessible error states after the API contract is passing.
- Backend build command: `npm run build --prefix octofit-tracker/backend`
  - Result: Passes; starter TypeScript currently compiles.
- Frontend build command: `npm run build --prefix octofit-tracker/frontend`
  - Result: Passes; starter React and Vite code currently builds.

Implementation order:

1. Complete Mongoose schema validation and defaults in the data tier.
2. Complete seed fixtures and idempotent membership reconciliation.
3. Implement team and activity services/routes, including deliberate 4xx handling.
4. Implement leaderboard aggregation and workout-suggestion matching.
5. Implement presentation components and API fetch states.
6. Re-run the data tests, API tests, frontend tests, and both builds after each relevant tier change.
