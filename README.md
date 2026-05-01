# NoteNest - Student Note Sharing Platform

NoteNest is a complete student note sharing platform built with React, Vite, Firebase, and Tailwind CSS. It allows students to sign up, upload study notes, browse shared material, search and filter notes, and manage their own uploads without any custom backend server.

## Tech Stack

- React + Vite
- Firebase Authentication
- Firebase Firestore
- Firebase Storage
- Firebase Hosting
- Tailwind CSS

## Features

- Student signup, login, logout, and protected routes
- Upload PDF, DOC, and DOCX study notes
- Save note files in Firebase Storage
- Save note metadata in Firestore
- Browse all shared notes in a dashboard
- Search by title or subject
- Filter by semester and department
- Download notes directly from Firebase Storage
- View personal uploads
- Delete both Firestore documents and Storage files
- Loading states, error handling, and empty states
- Responsive and college-demo-friendly UI

## Screenshots

Add screenshots here after running the app locally:

- `docs/screenshots/login-page.png`
- `docs/screenshots/dashboard-page.png`
- `docs/screenshots/upload-page.png`
- `docs/screenshots/my-uploads-page.png`

You can keep these as placeholders for now and replace them before final submission.

## Project Structure

```text
src/
  components/
  firebase/
  pages/
  routes/
  utils/
```

## Firebase Setup

1. Create a Firebase project in the Firebase Console.
2. Enable `Authentication` and turn on the `Email/Password` provider.
3. Create a `Firestore Database` in production or test mode.
4. Create a `Storage` bucket.
5. Create a web app inside Firebase and copy the config values.
6. Copy `.env.example` to `.env`.
7. Fill in the Firebase environment variables in `.env`.

Example:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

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

Each signed up student gets a profile document:

```js
{
  uid: string,
  name: string,
  email: string,
  createdAt: Timestamp
}
```

### `notes`

Each uploaded note stores:

```js
{
  title: string,
  subject: string,
  semester: string,
  department: string,
  description: string,
  downloadURL: string,
  storagePath: string,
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

## Firebase Rules

This project includes:

- [firestore.rules](./firestore.rules)
- [firestore.indexes.json](./firestore.indexes.json)
- [storage.rules](./storage.rules)
- [firebase.json](./firebase.json)

Behavior:

- Only authenticated users can read notes
- Users can only create notes under their own `uploaderId`
- Users can only delete their own notes
- Storage writes are locked to the owner folder

## Firebase Hosting Deployment

1. Install Firebase CLI if needed:

```bash
npm install -g firebase-tools
```

2. Login and initialize your project:

```bash
firebase login
firebase use --add
```

3. Deploy rules and hosting:

```bash
npm run build
firebase deploy
```

## College Review Talking Points

- The project uses a serverless architecture with Firebase only.
- Authentication is handled by Firebase Authentication using email and password.
- Firestore stores all note metadata for listing and filtering.
- Firebase Storage keeps the uploaded files and provides download URLs.
- Protected routes prevent unauthenticated access to the dashboard.
- The app is organized with a clean folder structure for easy explanation and maintenance.
- Firebase Hosting supports SPA rewrites through `firebase.json`.

## Notes

- If note listing for `My Uploads` needs a composite index, Firebase will show a direct link in the browser console to create it.
- Make sure Firestore and Storage rules are deployed before testing uploads and deletes.
- Add real screenshots before your presentation or viva.
