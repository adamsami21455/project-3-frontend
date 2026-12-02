import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import SignupPage from "./pages/auth/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/auth/SigninPage";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

import AllGames from "./pages/games/AllGames"
import CommunityGames from "./pages/games/CommunityGames";
import CreateGame from "./pages/games/CreateGame";
import EditGame from "./pages/games/EditGame";
import GameDetails from "./pages/games/GameDetails";
import EditReview from "./pages/reviews/EditReview";


function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

        <Route path="/games" element={<ProtectedRoute><AllGames /></ProtectedRoute>} />
        <Route path="/games/community" element={<ProtectedRoute><CommunityGames /></ProtectedRoute>} />
        <Route path="/games/new" element={<ProtectedRoute><CreateGame /></ProtectedRoute>} />
        <Route path="/games/:gameId" element={<ProtectedRoute><GameDetails /></ProtectedRoute>} />
        <Route path="/games/:gameId/edit" element={<ProtectedRoute><EditGame /></ProtectedRoute>} />
        <Route path="/games/:gameId/reviews/:reviewId/edit" element={<ProtectedRoute><EditReview /></ProtectedRoute>} />
        
      </Routes>
    </div>
  );
}

export default App;
