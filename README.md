# Smart Finance Tracker

A personal finance app in development for tracking accounts, income, expenses, and budgets.

## Architecture

- **Client:** React and Vite for the user interface.
- **Server:** Express for the API.
- **Database:** MongoDB, accessed through Mongoose.

Currently, the client shows a heading and the server connects to MongoDB and provides `GET /api/health`. Finance features are not implemented yet.

## Idea: SimpleFIN

[SimpleFIN Bridge](https://bridge.simplefin.org/) could let users import their own account balances and transactions through read-only access instead of entering everything manually. This is a suggestion, not an implemented feature.

## Development

Requires Node.js, npm, and MongoDB. Run each app in a separate terminal:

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

Set `MONGO_URI` in the server environment or a local `server/.env`. The server defaults to port `5000` and requires a database connection. Keep credentials out of source control.
