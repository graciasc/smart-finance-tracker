# Smart Finance Tracker

A personal finance app for accounts, income, expenses, and budgets. Early scaffold; finance features are not implemented yet.

## Stack

- Client: React, Vite, Tailwind CSS v4, and daisyUI (basic homepage POC).
- API: Express.
- Database: MongoDB and Mongoose.

## SimpleFIN idea

Optional [SimpleFIN Bridge](https://bridge.simplefin.org/) support could let users import their own balances and transactions through read-only access. This is a proposal only.

## Proposals

- [Client UI](proposals/client-ui.md) — daisyUI (POC homepage implemented in `client/`) and React Router (proposal).

## Development

Requires Node.js, npm, and MongoDB. Run in separate terminals:

```bash
cd client && npm install && npm run dev
```

```bash
cd server && npm install && npm run dev
```

Set `MONGO_URI` in the server environment or `server/.env`. The server defaults to port `5000`. Do not commit credentials.
