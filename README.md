# Contacts CRM (React + Bootstrap + react-hook-form + Zod + axios)

Mini CRM for managing contacts (CRUD). **One-screen SPA without React Router**: the form opens on the same page via state switching.

## Stack
- React + TypeScript (Vite)
- Bootstrap 5
- axios
- react-hook-form
- zod + @hookform/resolvers
- json-server (mock API)

## Features
- Contacts list (Bootstrap table)
- Search by name/email (local)
- Filter by status (all/active/inactive)
- Create/Edit contact (single form)
- Delete contact
- Loading spinner and Error alert

## API
JSON Server endpoints:
- GET /contacts
- GET /contacts/:id
- POST /contacts
- PUT /contacts/:id
- DELETE /contacts/:id

## How to run

1) Install dependencies:
```bash
npm install
```

2) Run frontend + API (one command):
```bash
npm run dev
```

If you want to run them separately:

Terminal 1 (API):
```bash
npm run api
```

Terminal 2 (UI):
```bash
npm run dev:ui
```

Open in browser: http://localhost:5173

## What I would improve with more time
- Debounced search + pagination
- Better UX (Bootstrap Toasts instead of alert/confirm)
- Input masking/formatting for phone numbers
- Tests (validators + components)
- Server-side filtering/sorting
