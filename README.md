# MyBetterMe

MyBetterMe is a habit-tracking web app for building routines and seeing what you’ve completed each day. It pairs a React frontend with an ASP.NET Core API and uses Supabase for authentication and data storage.

Built with Paula Camacho González and Valeria Rodríguez Ramírez.

## Preview

[![MyBetterMe home page and feature carousel](design/final/home.png)](design/final/home.png)

| Daily dashboard | Create a habit |
| --- | --- |
| [![Daily habits and completion progress](design/final/habits.png)](design/final/habits.png) | [![New habit form with category and schedule options](design/final/create.png)](design/final/create.png) |

## Tech stack

- **Frontend** — React 19, Vite, React Router, and Tailwind CSS
- **API** — C#, ASP.NET Core on .NET 9, and Swagger
- **Database and authentication** — Supabase and PostgreSQL
- **Testing** — Vitest and React Testing Library

## Features

- **Habit scheduling.** Create, edit, categorize, and delete habits. Set them to repeat daily, on selected weekdays, or at an hourly interval.
- **Daily progress.** See which habits are due, mark them complete, and track the percentage completed on the dashboard.
- **Personal accounts.** Sign up with email, edit your profile, and change your password. Supabase policies keep each user’s habits and completion records private to that account.
- **Email reminders.** Trigger a reminder for pending habits through the API when SMTP credentials are configured.

## Run locally

Open the repository root in VS Code. These instructions use PowerShell and require the [.NET 9 SDK](https://dotnet.microsoft.com/download/dotnet/9.0) and [Node.js 24 LTS with npm](https://nodejs.org/en/download).

### 1. Set up Supabase

- **Hosted.** Run the [migration](supabase/migrations/20261215000000_mybetterme.sql) in the SQL Editor of a new Supabase project. If email confirmation is enabled, set the Auth Site URL to `http://localhost:5173`.
- **Local.** With Docker Desktop running, execute `npx.cmd supabase start` from the repository root to start Supabase and apply the migration.

### 2. Configure the connection

Create the following files from their templates if needed. Use the same Supabase Project URL and publishable key (or legacy `anon` key) in both.

| File | Settings |
| --- | --- |
| `mybetterme-project/.env.local` ([template](mybetterme-project/.env.example)) | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_API_URL=http://localhost:7117` |
| `mybetterme-backend/Api/.env` ([template](mybetterme-backend/Api/.env.example)) | `Supabase__Url` and `Supabase__AnonKey` |

### 3. Start the app

From the repository root, start the API in one terminal.

```powershell
Set-Location .\mybetterme-backend\Api
dotnet run --launch-profile http --artifacts-path ..\..\artifacts
```

From the repository root, start the frontend in a second terminal.

```powershell
Set-Location .\mybetterme-project
npm.cmd ci
npm.cmd run dev
```

Open [MyBetterMe](http://localhost:5173) and create a test account. The API is available in [Swagger](http://localhost:7117/swagger). From `mybetterme-project`, run `npm.cmd test` for the frontend tests or `npm.cmd run build` for a production build.
