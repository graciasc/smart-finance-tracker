# Smart Finance Tracker

A personal finance app for accounts, income, expenses, and budgets. Early scaffold; finance features are not implemented yet.

## Stack

- Client: React and Vite.
- API: Express.
- Database: MongoDB and Mongoose.

## Proposals

- [SimpleFIN imports](proposals/simplefin.md) — an idea for discussion.

## Development

Requires Node.js, npm, and MongoDB. Run in separate terminals:

```bash
cd client && npm install && npm run dev
```

```bash
cd server && npm install && npm run dev
```

Set `MONGO_URI` in the server environment or `server/.env`. The server defaults to port `5000`. Do not commit credentials.
