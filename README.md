# MediBook

A medical appointment booking web app, built as an ITI Menofia (OS46) project. It supports Arabic and English (RTL/LTR) and light and dark themes.

## Features

**Patients**
- Search doctors and filter by specialty
- View a doctor’s profile and book an available time slot
- Follow appointments from a personal dashboard

**Doctors**
- Dashboard for appointments
- Edit profile, fees, specialty and available slots

**Admins**
- View all accounts
- Block and unblock patients and doctors

## Tech stack

React, Vite, Material UI, React Router, Zustand, Axios, React Hook Form and json-server.

## Getting started

```bash
npm install
```

Start the API (port 3001):

```bash
npx json-server@0.17 --watch db.json --port 3001
```

Start the app in a second terminal:

```bash
npm run dev
```

Then open http://localhost:5173.

To use a different API address, set `VITE_API_URL` in a `.env` file.

## Project structure

```
src/
  api/          API requests
  components/   Shared UI
  context/      Auth, theme and language
  pages/        App screens
  routes/       Routes and role protection
  store/        Zustand stores
  utils/        Helpers
```

## Limitations

This is a training project. Authentication and permissions are checked in the frontend only, and json-server stores passwords as plain text. Don’t use real personal data or real passwords.