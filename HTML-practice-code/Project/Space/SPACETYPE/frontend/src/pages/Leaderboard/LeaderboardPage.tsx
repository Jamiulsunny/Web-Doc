import React, { useEffect, useState } from 'react';

interface LeaderEntry {
  _id: string;
  username: string;
  level: number;
  xp: number;
  rank: string;
  totalRaces: number;
  totalWins: number;
  bestWpm: number;
  bestAccuracy: number;
}

export const LeaderboardPage: React.FC = () => {
  const [leaders, setLeaders] = useState<LeaderEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/game/leaderboard')
      .then((res) => res.json())
      .then((data) => setLeaders(data.leaders || []))
      .catch(() => setLeaders([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="font-display text-4xl font-bold text-white">Global Leaderboard</h1>
      <p className="mt-2 text-[#94A3B8]">Live rankings sourced from verified race and typing records.</p>

      <div className="glass-panel mt-8 overflow-x-auto rounded-xl">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#26344D] bg-[#10182B] text-xs uppercase text-[#94A3B8]">
            <tr>
              <th className="px-4 py-3">Rank</th>
              <th className="px-4 py-3">Pilot</th>
              <th className="px-4 py-3">Tier</th>
              <th className="px-4 py-3">Best WPM</th>
              <th className="px-4 py-3">Accuracy</th>
              <th className="px-4 py-3">Wins / Races</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-[#94A3B8]">Loading live rankings...</td></tr>
            ) : leaders.length === 0 ? (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-[#94A3B8]">No race records yet. Start backend + MongoDB and complete a race to appear here!</td></tr>
            ) : (
              leaders.map((p, idx) => (
                <tr key={p._id} className="border-b border-[#26344D]/50 hover:bg-[#10182B]/60">
                  <td className="px-4 py-3 font-bold text-[#00E5FF]">#{idx + 1}</td>
                  <td className="px-4 py-3 font-semibold text-white">{p.username}</td>
                  <td className="px-4 py-3 text-[#A855F7]">{p.rank}</td>
                  <td className="px-4 py-3 font-bold text-[#38BDF8]">{p.bestWpm}</td>
                  <td className="px-4 py-3 text-[#22C55E]">{p.bestAccuracy}%</td>
                  <td className="px-4 py-3 text-[#94A3B8]">{p.totalWins} / {p.totalRaces}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
