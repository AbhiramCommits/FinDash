# FinDash

A dashboard for transaction cost analysis (TCA): how far trades were executed
from their benchmark price, by day, client and trading algorithm.

![Dashboard with trade totals and trades by algorithm](docs/dashboard.png)

![Daily slippage and price difference](docs/tca.png)

The data in the pictures is the made-up sample data from `server/db/seed.sql`.

## What is in it

- **Server** (`server/`): Express and PostgreSQL. Users sign in with a password
  and get a token that lasts 8 hours. There are three roles: admin, analyst and
  viewer. Only admins can register users, and viewers can't see client analytics.
- **Client** (`client/`): React and Vite, with charts from Recharts.

| Endpoint | Returns |
| --- | --- |
| `POST /api/auth/login` | a token |
| `POST /api/auth/register` | a new user (admin only) |
| `GET /api/analytics/summary` | trades, notional and average slippage for the last 30 days |
| `GET /api/analytics/tca?start=&end=&client_id=` | average slippage and price difference per day |
| `GET /api/analytics/clients` | totals per client (admin and analyst) |
| `GET /api/analytics/top-algos` | the three algorithms with the lowest slippage |

## Run it

You need Node 20 or newer and a running PostgreSQL.

```bash
cd server
npm ci
cp .env.example .env              # set JWT_SECRET and the database addresses
psql -d postgres -f db/schema.sql # creates findash_db
psql -d postgres -f db/seed.sql
node db/create-user.js admin <password> admin
npm start                         # http://localhost:3000
```

In a second terminal:

```bash
cd client
npm ci
npm run dev                       # open the address it prints
```

## Tests

```bash
cd server && npm test
```

Eight tests cover sign-in, roles and the analytics endpoints against a real
PostgreSQL database. They recreate the tables in the database that
`TEST_DATABASE_URL` points to. The client has no tests.
