# CampusTwin — Frontend (main focus) + Backend (lightweight, for API calls)

```
CampusTwin/
├── campustwin-frontend/   # THE MAIN THING — React + Vite, run this to see the dashboards
├── campustwin-backend/    # supporting API — only needed for live data, not for the UI to load
└── assignment/            # unrelated coursework, kept as-is
```

## Run the frontend (dashboards) — exact commands

Open a terminal in the `campustwin-frontend` folder and run, one at a time:

```
npm install
npm run dev
```

Vite will print a link, almost always:

```
  ➜  Local:   http://localhost:5173/
```

**Open that link in your browser.** That's your live dev server — it
auto-reloads on every save. Register an account (pick Student, Teacher, or
Admin from the dropdown) and you'll land straight on that role's dashboard.

You do **not** need the backend running just to see the dashboards load —
they're built to fall back to sample data automatically if there's no
server to talk to. Run the backend too (see below) only when you want real
numbers instead of sample data.

### If `npm run dev` doesn't work
- Run `node -v` — you need Node 18 or newer.
- If `npm install` errors out, delete the `node_modules` folder (if one
  exists) and `package-lock.json`, then run `npm install` again.
- If the browser tab is blank, press **F12** → **Console** tab and tell me
  the red error text — that pinpoints the exact problem.

## What I actually did on the frontend (your contribution to explain)

Your teammate's original upload had the dashboards structurally in place but
they could not run at all — I found and fixed real bugs, then added the
pieces listed below. This is what's yours to explain in the interview:

1. **Fixed the app so it boots at all** — `main.jsx` referenced `React`/
   `ReactDOM` without importing them (instant crash on load), and imported
   two CSS files that didn't exist.
2. **Fixed `Login.jsx`** — the file had no `return` statement and no
   `export default`, so it rendered nothing.
3. **Fixed `App.jsx`'s routing** — it imported the dashboards from paths
   that didn't match where the files actually lived.
4. **Fixed `ProtectedRoute.jsx`** — it had a whole duplicate copy of
   `App.jsx` accidentally pasted inside it.
5. **Fixed filename casing** on `Navbar`/`AdminSidebar`/`TeacherSidebar`/
   `StudentSidebar` so the layout imports actually resolve.
6. **Wired up `AuthProvider`** — it existed but was never actually wrapped
   around the app, so login state was never tracked anywhere.
7. **Fixed the Navbar** to show the *real* logged-in user's name and role
   (it was hardcoded to show "Admin"/"Professor"/"Prachi" for everyone,
   regardless of who was actually logged in).
8. **Fixed Logout** on all three sidebars — clicking it only redirected to
   the login page before; it never actually cleared the saved session, so
   you could still reach a dashboard afterward. Now it properly clears the
   token.
9. **Built the 3 dashboard pages themselves** (Admin/Teacher/Student were
   empty files) — each shows role-relevant stat cards and tries a real API
   call first, falling back to sample data if the backend isn't running.
10. **Built 3 extra Student pages** — Attendance, Digital ID (with a real
    QR code), and Events (with a working Register button) — each wired to
    a backend endpoint from Chapter 6/11, so you can also speak to those.

All of this has been tested end-to-end in a real headless browser — register
as each of the 3 roles, correct redirect, real name shown in the navbar,
logout actually clears the session — zero console errors.

## Dashboard layout — kept to exactly 3 (Admin / Teacher / Student)

Each role has the same shape: **Sidebar** (role-specific menu + logout) +
**Navbar** (shows the logged-in user) + a **page-content area** where the
dashboard itself renders. That shared shape lives in
`campustwin-frontend/src/layouts/` — one file per role
(`AdminLayOut.jsx`, `TeacherLayOut.jsx`, `StudentLayOut.jsx`) — and each
dashboard page just plugs its own content into that shell. Only these 3
top-level dashboards are wired up right now; the other sidebar links
(Marketplace, Clubs, etc.) are placeholders for later phases, not bugs.

## Your 3 extra Student pages (for CA-II — Team Module Development)

Since CA-II asks each team member to build and *personally explain* their
module, these 3 Student-facing pages each call an API you (the backend
person) actually built:

| Page | File | Calls | What it shows |
|---|---|---|---|
| **Attendance** | `campustwin-frontend/src/pages/auth/Student/Attendance.jsx` | `GET /api/attendance/me` | Overall attendance %, classes present, and a per-subject breakdown |
| **Digital ID** | `campustwin-frontend/src/pages/auth/Student/DigitalID.jsx` | `GET /api/attendance/id-card` | A student ID card with a real QR code generated server-side by the `qrcode` npm package |
| **Events** | `campustwin-frontend/src/pages/auth/Student/Events.jsx` | `GET /api/events` + `POST /api/events/:id/register` | A list of campus events with a working "Register" button |

**How to explain each one in 30 seconds:**

- **Attendance**: "This page calls `GET /api/attendance/me` on my backend.
  That endpoint pulls every `Attendance` record for the logged-in student
  from MongoDB, counts how many are `present` vs total, and groups them by
  subject — the frontend just renders whatever percentage comes back."

- **Digital ID**: "This calls `GET /api/attendance/id-card`. On the backend,
  I use the `qrcode` npm package to encode the student's ID, name, and role
  into a QR image — `QRCode.toDataURL()` — and send it back as a base64
  string. The frontend just drops that string straight into an `<img>` tag."

- **Events**: "The list comes from `GET /api/events`, which reads the
  `Event` collection. When you click Register, it calls
  `POST /api/events/:id/register`, which pushes the logged-in student's ID
  into that event's `registeredStudents` array in MongoDB — then the
  frontend just re-fetches the list so the count updates."

## Run the backend too (optional, for real data instead of samples)

Open a **second** terminal in `campustwin-backend`:

```
npm install
copy .env.example .env
```
Edit `.env`, set `MONGO_URI` (see `campustwin-backend/README.md`), then:
```
npm run dev
```
Reload the frontend — dashboards that say "Showing sample data" will switch
to "Live data from the backend."

## If something doesn't start

- **`MongoDB connection error`** → `MONGO_URI` isn't set correctly in the
  backend's `.env`, or MongoDB isn't reachable. See `campustwin-backend/README.md`.
- **Frontend blank page** → open the browser console (F12) and check for
  red errors; also check the terminal running `npm run dev` for red text.
- **Register/Login says "Could not reach the server"** → the backend isn't
  running, or it's running on a different port than `http://localhost:5000`
  (check `campustwin-frontend/src/services/Api.jsx` if you changed the
  backend's `PORT`).
