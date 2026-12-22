# Smart Finance Tracker

Smart Finance Tracker is a personal finance application in development. Its intended purpose is to help people organize accounts, track income and expenses, and compare spending with budgets.

The repository currently contains a React client and an Express server scaffold. The finance-tracking workflow below describes the intended product, not features that are already available.

## Finance tracking at a glance

A high-level tracking workflow is:

1. Organize the accounts whose activity you want to track.
2. Record income and expense transactions against those accounts.
3. Group transactions into categories to understand where money comes from and where it goes.
4. Set budgets and compare them with categorized spending.
5. Review account activity and financial summaries to guide spending decisions.

The server directory structure anticipates these domain areas:

| Area                     | Intended responsibility                                           |
| ------------------------ | ----------------------------------------------------------------- |
| Users and authentication | Identify users and control access to their financial information. |
| Accounts                 | Organize the accounts associated with a user's finances.          |
| Transactions             | Record the activity used to track income and expenses.            |
| Categories               | Group transactions for spending and income analysis.              |
| Budgets                  | Represent spending targets for comparison with actual activity.   |
| Financial summaries      | Bring account, transaction, and budget information together.      |

These areas are currently represented by empty source files. Transaction entry, budget comparisons, summaries, authentication, and automatic bank synchronization are not implemented.

## Architecture

The project separates the browser application from the backend:

- **Client:** React with TypeScript/TSX, served and built with Vite. The current screen renders the `Smart Finance` heading; it does not call the server yet.
- **Server:** Express with TypeScript. It enables CORS and JSON request parsing, exposes `GET /api/health`, and uses centralized error middleware.
- **Database:** MongoDB, accessed through Mongoose. Server startup connects to the database before accepting requests. Finance schemas and persistence operations are not implemented yet.

### Intended request flow

The following is the target architecture for finance features. The route, controller, service, and model layers have files reserved for them, but are not wired into a working finance API yet.

```mermaid
flowchart LR
    Client[React client] -->|HTTP / JSON| Routes[Express routes]
    Routes --> Middleware[Authentication and validation]
    Middleware --> Controllers[Controllers]
    Controllers --> Services[Finance services]
    Services --> Models[Mongoose models]
    Models --> Database[(MongoDB)]
```

Routes will define the API surface, middleware will handle access and input checks, controllers will handle requests and responses, and services will hold finance logic. Models will define the stored data. Keeping those responsibilities separate provides a place for tracking calculations without putting them in the UI or request handlers.

### Repository layout

```text
client/
  src/             React entry point, application screen, and styles
  package.json     Frontend dependencies and Vite scripts
server/
  app.ts           Express setup, health endpoint, and error middleware
  server.ts        Environment loading, database connection, and HTTP startup
  config/          MongoDB connection configuration
  routes/          Reserved finance and authentication API routes
  controllers/     Reserved request handlers
  services/        Reserved finance and authentication logic
  models/          Reserved user, account, transaction, category, and budget models
  middleware/      Error handling and reserved access/validation middleware
  utils/           Reserved calculations and error helpers
  package.json     Backend dependencies and scripts
```

## Development scaffold

The client and server have separate dependency installations and development processes. With Node.js, npm, and a MongoDB instance available, run each in its own terminal:

```bash
cd client
npm install
npm run dev
```

```bash
cd server
npm install
npm run dev
```

The server reads `MONGO_URI` from its environment and requires a database connection to start. `PORT` is optional and defaults to `5000`. Supply a development database URI through your environment or a local `server/.env`; do not commit credentials or use production financial data for local development.

Once the server is running, `GET /api/health` returns a JSON status response. This checks the running server scaffold, not the availability of finance-tracking features.
