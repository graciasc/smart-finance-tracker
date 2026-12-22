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
    SimpleFIN[SimpleFIN Bridge] -->|Read-only import| Services
```

- `client/src/`: browser UI.
- `server/app.ts` and `server/server.ts`: HTTP setup and database startup.
- `server/routes/`, `controllers/`, and `middleware/`: planned request handling, authentication, and validation.
- `server/services/`, `models/`, and `utils/`: planned finance logic, stored data, and calculations.

## SimpleFIN integration (planned)

[SimpleFIN Bridge](https://bridge.simplefin.org/) lets users bring their own account balances and transactions into the tracker through read-only access. The app does not receive their bank login credentials.

### Connection and import

1. The user connects supported institutions in SimpleFIN Bridge and creates a Setup Token.
2. The user submits that token to the tracker; the backend decodes it and makes a one-time POST to the claim URL.
3. The backend securely stores the returned Access URL, which contains HTTP Basic Auth credentials.
4. The backend requests the Access URL's `/accounts?version=2` endpoint and imports accounts, balances, and transactions. Repeated imports should update existing records using provider, account, and transaction IDs rather than create duplicates.
5. The user can revoke access in SimpleFIN Bridge. The tracker should offer a disconnect action that stops imports and deletes its stored credentials.

### Security and sync

- Keep tokens and Access URLs out of browser storage, logs, and source control; encrypt stored credentials and restrict access to the owning user.
- Validate claim/access destinations: HTTPS, trusted providers, no private-network targets or unsafe redirects.
- Plan daily updates, not real-time banking. Respect Bridge's guidance of 24 requests or fewer per day and date windows of at most 90 days; available history depends on the institution.
- Show sanitized provider errors from `errlist`. Handle failed claims and revoked access (`403`), and prompt users to disable a token if its claim fails.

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
