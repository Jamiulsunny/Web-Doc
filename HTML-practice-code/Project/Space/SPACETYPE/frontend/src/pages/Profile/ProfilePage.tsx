import React from 'react';
import { Link } from 'react-router-dom';
import { useGameStore } from '../../store/useGameStore';

export const ProfilePage: React.FC = () => {
  const { user } = useGameStore();

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-6 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-white">Pilot Profile</h1>
        <p className="mt-3 text-[#94A3B8]">Sign in to track your WPM history, race wins, XP, and unlocked spaceships.</p>
        <Link to="/login" className="mt-6 inline-block rounded-lg bg-[#00E5FF] px-6 py-2.5 font-semibold text-[#070B18]">
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="glass-panel rounded-xl p-8">
        <p className="text-xs font-semibold uppercase text-[#A855F7]">{user.rank}</p>
        <h1 className="font-display text-4xl font-bold text-white">{user.username}</h1>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-lg bg-[#10182B] p-4">
            <div className="text-xs text-[#94A3B8]">Best WPM</div>
            <div className="font-display text-3xl font-bold text-[#00E5FF]">{user.bestWpm}</div>
          </div>
          <div className="rounded-lg bg-[#10182B] p-4">
            <div className="text-xs text-[#94A3B8]">Best Accuracy</div>
            <div className="font-display text-3xl font-bold text-[#22C55E]">{user.bestAccuracy}%</div>
          </div>
          <div className="rounded-lg bg-[#10182B] p-4">
            <div className="text-xs text-[#94A3B8]">Wins / Races</div>
            <div className="font-display text-3xl font-bold text-[#38BDF8]">{user.totalWins}/{user.totalRaces}</div>
          </div>
          <div className="rounded-lg bg-[#10182B] p-4">
            <div className="text-xs text-[#94A3B8]">XP / Level</div>
            <div className="font-display text-3xl font-bold text-[#F59E0B]">{user.xp} (Lv.{user.level})</div>
          </div>
        </div>
      </div>
    </div>
  );
};
