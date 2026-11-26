# GameVault Frontend

## Overview

**GameVault** is a personal gaming library. After you sign up and sign in, you can build your collection by adding the games you own, each with a title, platform, genre and cover image.  

## Live Application

## Screenshots

### Home Page


### My Library

### Game Details

## Technologies Used

- **React** – component-based UI
- **Vite** – development server and build tool
- **React Router** – client-side routing and protected routes
- **Axios** – HTTP requests to the backend API
- **Context API** – global authentication state
- **CSS** – custom styling
- **ESLint** – code linting

## Features

- User registration and sign-in
- Signed-in session kept across page refreshes
- Protected routes that redirect guests to the sign-in page
- Navbar that changes for guests and signed-in users
- Add, view, edit and delete games in your library
- Completion status and personal rating for each game
- Filter your library by status and platform
- Browse community libraries
- Write and delete your own reviews
- Error messages from the API shown in forms

## Project Structure

```
src/
├── assets/
├── components/
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── auth/
│   │   ├── SigninPage.jsx
│   │   └── SignupPage.jsx
│   ├── Dashboard.jsx
│   └── Homepage.jsx
├── services/
│   ├── api.js
│   └── authService.js
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```

| Folder / File | Purpose |
|---|---|
| `components` | Reusable UI pieces like the navbar and route guard |
| `context` | `AuthContext` holds the signed-in user for the whole app |
| `pages` | One component per route |
| `services` | Axios instance and functions that call the backend API |
| `App.jsx` | Route definitions |
| `main.jsx` | App entry point with the router and auth provider |

## Getting Started

### Prerequisites

### Installation


## Application Routes

| Route | Page | Access |
|---|---|---|
| `/` | Home page | Public |
| `/sign-up` | Sign up page | Public |
| `/sign-in` | Sign in page | Public |
| `/dashboard` | My library | Authenticated |
| `/games/new` | Add a game | Authenticated |
| `/games/:gameId` | Game details and reviews | Authenticated |
| `/games/:gameId/edit` | Edit a game | Owner |
| `/community` | Browse community libraries | Authenticated |
| `*` | Not-found page | Public |

## User Stories

1. As a guest, I want to sign up for an account.
2. As a guest, I want to sign in to my account.
3. As a user, I want to sign out.
4. As a user, I want to add a game to my library.
5. As a user, I want to see all the games in my library.
6. As a user, I want to see the details of one game.
7. As a user, I want to edit a game.
8. As a user, I want to delete a game.
9. As a user, I want to mark a game as Playing, Completed or Dropped.
10. As a user, I want to rate my games from 1 to 5 stars.
11. As a user, I want to filter my games by status or platform.
12. As a user, I want to see other players' games.
13. As a user, I want to write a review on a game.
14. As a user, I want to read the reviews on a game.
15. As a user, I want to edit or delete my own reviews.

## Future Enhancements

- Stats dashboard (total games, % completed, favorite platform)
- Search the RAWG video game database when adding a game to auto-fill the title and cover art
- Hours-played tracking
- Wishlist for games you want to buy
- Sort your library by title, rating or date added
- Light and dark theme toggle

## Team Members

| Name | GitHub |
|---|---|
| Student Name | [GitHub profile](https://github.com/) |
| Student Name | [GitHub profile](https://github.com/) |

## Credits

- Authentication starter structure adapted from the course JWT auth template
- [React documentation](https://react.dev/)
- [React Router documentation](https://reactrouter.com/)
