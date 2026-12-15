# UT ACE

> **Competition prototype, not a United Tractors product.** UT ACE was made
> during my internship at United Tractors as our entry for Innoventure 2024,
> where it won 1st place. It is not an official United Tractors application or
> service. The United Tractors name and logo belong to PT United Tractors Tbk.
> The other prototype from the same internship is
> [Hello MecSher](https://github.com/Wisnuaryo8/hello-mecsher), made for UT
> Digital Hackathon 2024.

Front-end build of **UT ACE**, a carbon management dashboard concept for heavy
equipment operators at United Tractors. A friend designed the interface in
Figma; I built this web app from that design.

There is no backend. Sign-in, role checks and the chatbot run in the browser,
and every figure on the dashboards is sample data copied from the Figma file.
Anything you change (vouchers, alerts, settings, read notifications) is saved
in `localStorage` and can be cleared from the Setting page.

## Demo accounts

| Role     | Username   | Password      | Lands on          |
| -------- | ---------- | ------------- | ----------------- |
| Operator | `operator` | `operator123` | `/operator`       |
| Admin    | `admin`    | `admin123`    | `/admin/operator` |

"Remember Me" keeps the session in `localStorage`; without it the session ends
when the tab closes. Each role is redirected away from the other role's pages.

## Screens

- **Login** and **Forgot Password**: shared by both roles. A reset request
  shows up in the admin's notifications.
- **Operator**: Dashboard (unit detail, carbon quota, score, leaderboard,
  carbon production, fuel consumption), Carbon Credit (redeem credit as
  vouchers), E-Learning, Chatbot, Setting.
- **Admin**: Operator Dashboard (operator profile, quota alert), Site Dashboard
  (site summary, site scope, unit population, unit carbon production), Unit
  Dashboard, Chatbot, Setting.
- **Shared parts**: notifications, the reporting period picker, and full views
  of the leaderboard and carbon production cards.

The Figma file has frames for Login, the three dashboards, E-Learning and
Chatbot. Forgot Password, Carbon Credit, Unit Dashboard, Setting and the
notification panel are not in the file; they reuse its cards, colors and type.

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
