# GameLib Frontend

## Overview

**GameLib** is a personal gaming library. After you sign up and sign in, you can build your collection by adding the games you own, each with a title, platform, genre and cover image.  

### How it works

1. **Sign up** for an account, then **sign in**.
2. Click **Add a Game** and fill in the title, platform, genre, status, rating, cover image URL and notes.
3. Open **My Games** to see your library as a grid of cards. Use the **Status** and **Platform** dropdowns to filter it.
4. Click a game to open its details page. If it's yours, you can **edit** or **delete** it there.
5. Open **Community Games** to browse every player's games, read their reviews and write your own.
6. Switch between **light and dark mode** from the navbar at any time.

## Live Application

- **Backend Repository:** [project-3-backend](https://github.com/adamsami21455/project-3-backend)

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
- Write, edit and delete your own reviews
- Edit and delete buttons only shown to the owner
- Light and dark theme toggle, remembered between visits
- Empty-state messages when there are no games or reviews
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
│   ├── games/
│   │   ├── AllGames.jsx
│   │   ├── AllGames.css
│   │   ├── CommunityGames.jsx
│   │   ├── CommunityGames.css
│   │   ├── CreateGame.jsx
│   │   ├── EditGame.jsx
│   │   ├── GameDetails.jsx
│   │   └── GameDetails.css
│   ├── reviews/
│   │   └── EditReview.jsx
│   ├── Homepage.jsx
│   └── Homepage.css
├── services/
│   ├── api.js
│   ├── authService.js
│   ├── gameService.js
│   └── reviewService.js
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```

| Folder / File | Purpose |
|---|---|
| `components` | Reusable UI pieces like the navbar and route guard |
| `context` | `AuthContext` holds the signed-in user for the whole app |
| `pages` | One component per route, grouped into `auth`, `games` and `reviews` |
| `services` | Axios instance (adds the JWT to every request) and the auth, game and review API calls |
| `App.jsx` | Route definitions |
| `main.jsx` | App entry point with the router and auth provider |

## Getting Started

### Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/)

The backend API has to be running. Follow the setup steps in the [GameLib Backend API](https://github.com/adamsami21455/project-3-backend) repository first.

### Installation

#### 1. Clone the repository

```bash
git clone https://github.com/adamsami21455/project-3-frontend.git
cd project-3-frontend
```

#### 2. Install dependencies

```bash
npm install
```

#### 3. Create the environment file

Create a `.env` file in the root directory:

```
VITE_BACK_END_SERVER_URL=http://localhost:3000
```

#### 4. Start the development server

```bash
npm run dev
```

Go to:

```
http://localhost:5173
```

## Application Routes

| Route | Page | Access |
|---|---|---|
| `/` | Home page | Public |
| `/sign-up` | Sign up page | Public |
| `/sign-in` | Sign in page | Public |
| `/games` | My Games (your library) | Authenticated |
| `/games/community` | Community Games | Authenticated |
| `/games/new` | Add a game | Authenticated |
| `/games/:gameId` | Game details and reviews | Authenticated |
| `/games/:gameId/edit` | Edit a game | Owner |
| `/games/:gameId/reviews/:reviewId/edit` | Edit a review | Review author |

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

- Admin dashboard to manage all users, games and reviews
- Stats dashboard (total games, % completed, favorite platform)
- Search the RAWG video game database when adding a game to auto-fill the title and cover art
- Hours-played tracking
- Wishlist for games you want to buy
- Sort your library by title, rating or date added

## Team Members

| Name | GitHub |
|---|---|
| Adam Alabbasi | [adamsami21455](https://github.com/adamsami21455) |
| Hamad Abdulla | [hamad802n](https://github.com/hamad802n) |

## Credits

- Zaid
- Omar
- GA Material
- JWT auth template
