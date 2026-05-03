# NoteNest - Student Note Sharing Platform

NoteNest is a student note sharing platform built with React, Vite, Firebase, Supabase, and Tailwind CSS. It lets students sign up, upload notes, browse shared material, search and filter resources, and manage their own uploads without a custom backend server.

## Tech Stack

- React + Vite
- Firebase Authentication
- Firebase Firestore
- Supabase Storage
- Firebase Hosting
- Tailwind CSS

## Architecture

- Firebase Authentication handles signup, login, logout, and protected routes
- Firebase Firestore stores note metadata and user profile documents
- Supabase Storage stores the actual PDF, DOC, and DOCX files
- Firebase Hosting serves the frontend

This setup avoids Firebase Storage billing requirements while keeping Firebase Auth and Firestore in the project.

## Features

- Student signup, login, logout, and protected routes
- Upload PDF, DOC, and DOCX study notes
- Store note files in Supabase Storage
- Store note metadata in Firebase Firestore
- Browse all shared notes in a dashboard
- Search by title or subject
- Filter by semester and department
- Download notes directly from Supabase public URLs
- View personal uploads
- Delete both Firestore metadata and Supabase files
- Loading states, error handling, and empty states
- Responsive and college-demo-friendly UI

## Screenshots

Add screenshots here after running the app locally:

- `docs/screenshots/login-page.png`
- `docs/screenshots/dashboard-page.png`
- `docs/screenshots/upload-page.png`
- `docs/screenshots/my-uploads-page.png`

## Project Structure

```text
src/
  components/
  firebase/
  pages/
  routes/
  supabase/
  utils/
```

## Environment Variables

Copy `.env.example` to `.env`.

### Firebase

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

### Supabase

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_SUPABASE_BUCKET=notes
```

## Firebase Setup

1. Create or open your Firebase project.
2. Enable `Authentication` and turn on the `Email/Password` provider.
3. Enable `Cloud Firestore`.
4. Deploy the Firestore rules in [firestore.rules](./firestore.rules).
5. Add the Firebase web app config to `.env`.

### Firestore Rules

This project already includes [firestore.rules](./firestore.rules) and [firestore.indexes.json](./firestore.indexes.json).

Deploy them with:

```bash
firebase deploy --only firestore
```

## Supabase Setup

1. Create a Supabase project.
2. Go to `Storage`.
3. Create a bucket named `notes` or change `VITE_SUPABASE_BUCKET`.
4. Make the bucket `Public`.
5. Add your Supabase project URL and anon key to `.env`.

For a simple college-project setup, create Storage policies that allow uploads and deletes from the client. Since this app uses Firebase Auth rather than Supabase Auth, Supabase cannot identify your Firebase user directly from the browser without extra integration.

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the local URL shown by Vite.

## Firestore Data Model

### `users`

```js
{
  uid: string,
  name: string,
  email: string,
  createdAt: Timestamp
}
```

### `notes`

```js
{
  title: string,
  subject: string,
  semester: string,
  department: string,
  description: string,
  downloadURL: string,
  storagePath: string,
  bucket: string,
  fileName: string,
  fileType: string,
  fileExtension: string,
  fileSize: number,
  uploaderId: string,
  uploaderName: string,
  uploaderEmail: string,
  createdAt: Timestamp
}
```

## What You Need To Change In Firebase

You do need a few Firebase changes:

- Keep `Firebase Authentication` enabled
- Enable `Cloud Firestore`
- Deploy [firestore.rules](./firestore.rules)
- Deploy [firestore.indexes.json](./firestore.indexes.json)

You do not need Firebase Storage for note files anymore.

## What You Need To Change Outside Firebase

You need to set up Supabase:

- Create a Supabase project
- Create a public bucket for notes
- Add `VITE_SUPABASE_URL`
- Add `VITE_SUPABASE_ANON_KEY`
- Optionally keep the bucket name as `notes`

## College Review Talking Points

- Firebase Auth secures user access
- Firestore stores searchable note metadata
- Supabase Storage stores note files on the free tier
- The frontend remains serverless and easy to deploy
- The folder structure is clean and easy to explain in review
