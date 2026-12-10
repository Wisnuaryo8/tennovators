# UT ACE

Front-end build of **UT ACE**, a carbon management dashboard for heavy equipment
operators. The prototype was designed in Figma during my internship at United
Tractors; this repo turns it into a working web app.

There is no backend. Sign-in, role checks and the chatbot run in the browser,
and every figure on the dashboards is sample data copied from the Figma file.

## Demo accounts

| Role     | Username   | Password      | Lands on          |
| -------- | ---------- | ------------- | ----------------- |
| Operator | `operator` | `operator123` | `/operator`       |
| Admin    | `admin`    | `admin123`    | `/admin/operator` |

"Remember Me" keeps the session in `localStorage`; without it the session ends
when the tab closes. Each role is redirected away from the other role's pages.

## Screens

- **Login**: shared by both roles.
- **Operator**: Dashboard (unit detail, carbon quota, score, leaderboard,
  carbon production, fuel consumption), E-Learning, Chatbot.
- **Admin**: Operator Dashboard (operator profile, quota alert), Site Dashboard
  (site summary, site scope, unit population, unit carbon production), Chatbot.

## Stack

Next.js 16 (App Router), React 19, TypeScript, CSS Modules. Charts are plain SVG
drawn in the same coordinate space as the Figma frames. Icons and illustrations
were exported from the Figma file.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run build && npm start` serves the production
build.

## Notes

- SF Pro, used throughout the design, cannot be served on the web. Apple devices
  get the system SF Pro; other devices fall back to Inter.
- The chatbot replies are scripted from the sample data. No AI model is
  connected.
