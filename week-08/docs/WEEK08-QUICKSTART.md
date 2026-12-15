# Week 08 — Quick Start

1. In the `week-08` folder, run `docker compose up -d`.
2. In `backend`, copy `.env.example` to `.env`, set a private 32+ character `JWT_SECRET`, and keep `PORT=3001`.
3. In `backend`, run `npm install`, `npx prisma generate`, `npx prisma migrate dev`, then `npm run dev`.
4. In `frontend`, run `node serve.js` to serve the dashboard at `http://localhost:5173`.
5. Register, sign in, and create a widget.
6. In `customer-site`, run `node serve.js` to serve the demo at `http://localhost:5500`.
7. Copy the public key from the dashboard and replace `REPLACE_WITH_WIDGET_PUBLIC_KEY` in `customer-site/index.html`.
8. Refresh the customer demo. Submit the form, then refresh the dashboard to see the lead.

The dashboard copies a production-shaped one-line script using the API's `/widget.v1.js` route. The customer demo intentionally uses the local `widget.js` file with `data-api` set to the backend origin so the two origins are easy to inspect during local testing.
