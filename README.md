# Smart Finance Tracker

A personal finance app for tracking income, expenses, accounts, and budgets.

**Status:** Early scaffold. The React client displays a heading; the Express server connects to MongoDB and exposes `GET /api/health`. Finance features, authentication, and integrations are not implemented yet.

## Finance tracking

The planned workflow helps users:

- Organize accounts and categorize income and expenses.
- Record transactions manually or import their own financial data.
- Compare spending with budgets and review financial summaries.

## Architecture

The client and server are separate applications. The intended finance-data flow is:

```mermaid
flowchart LR
    Client[React / Vite client] --> API[Express API]
    API --> Services[Finance services]
    Services --> Models[Mongoose models]
    Models --> Database[(MongoDB)]
```

- `client/src/`: browser UI.
- `server/app.ts` and `server/server.ts`: HTTP setup and database startup.
- `server/routes/`, `controllers/`, and `middleware/`: planned request handling, authentication, and validation.
- `server/services/`, `models/`, and `utils/`: planned finance logic, stored data, and calculations.

## Proposal: optional SimpleFIN import

One idea is to support [SimpleFIN Bridge](https://bridge.simplefin.org/) so users could bring their own account balances and transactions into the tracker instead of entering everything manually. This is a proposal for discussion, not an implemented feature or a roadmap commitment.

A possible approach:

- Users connect their institutions in SimpleFIN Bridge and provide a one-time Setup Token.
- The backend exchanges it for an Access URL and fetches read-only account and transaction data, without receiving bank login credentials.
- Imports update existing records rather than create duplicates; users retain the ability to revoke access in SimpleFIN Bridge.

If adopted, the integration would need secure server-side credential storage, validated HTTPS destinations, disconnect/error handling, and support for Bridge's daily-update and request limits.

References: [Protocol](https://www.simplefin.org/protocol.html) · [Bridge developer guide](https://beta-bridge.simplefin.org/info/developers).

## Local development

Requires Node.js, npm, and MongoDB. Run each application in its own terminal:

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

Set `MONGO_URI` in the server environment or a local `server/.env`. `PORT` defaults to `5000`; the database connection must succeed before the server starts. Do not commit credentials or use production financial data locally.
