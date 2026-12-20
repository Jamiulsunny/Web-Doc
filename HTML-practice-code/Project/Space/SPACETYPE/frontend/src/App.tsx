import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/navigation/Navbar';
import { HomePage } from './pages/Home/HomePage';
import { LearnPage } from './pages/Learn/LearnPage';
import { PracticePage } from './pages/Practice/PracticePage';
import { SpaceRacePage } from './pages/SpaceRace/SpaceRacePage';
import { HangarPage } from './pages/Hangar/HangarPage';
import { LeaderboardPage } from './pages/Leaderboard/LeaderboardPage';
import { ProfilePage } from './pages/Profile/ProfilePage';
import { AuthPage } from './pages/Auth/AuthPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#070B18] text-[#F8FAFC]">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/learn/academy" element={<LearnPage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/space-race" element={<SpaceRacePage />} />
          <Route path="/hangar" element={<HangarPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/register" element={<AuthPage />} />
          <Route path="*" element={<div className="py-24 text-center font-display text-3xl">404 — Sector Not Found</div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
