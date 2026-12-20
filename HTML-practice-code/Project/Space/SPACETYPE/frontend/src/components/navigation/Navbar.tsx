import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Rocket, Volume2, VolumeX } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Learn', to: '/learn' },
  { label: 'Practice', to: '/practice' },
  { label: 'Space Race', to: '/space-race' },
  { label: 'Hangar', to: '/hangar' },
  { label: 'Leaderboard', to: '/leaderboard' },
  { label: 'Profile', to: '/profile' },
];

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const { user, logout, soundEnabled, setSoundEnabled } = useGameStore();

  return (
    <header className="sticky top-0 z-50 border-b border-[#26344D] bg-[#070B18]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold tracking-wider text-white">
          <Rocket className="h-6 w-6 text-[#00E5FF]" />
          <span>SPACE<span className="text-[#38BDF8]">TYPE</span></span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.to || (item.to !== '/' && pathname.startsWith(item.to));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  active ? 'bg-[#131F35] text-[#00E5FF]' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="rounded-lg border border-[#26344D] bg-[#10182B] p-2 text-[#94A3B8] hover:text-[#00E5FF]"
            aria-label="Toggle Sound"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          {user ? (
            <div className="flex items-center gap-2">
              <span className="hidden text-sm font-medium text-[#38BDF8] sm:inline">{user.username}</span>
              <button
                onClick={logout}
                className="rounded-lg border border-[#26344D] px-3 py-1.5 text-xs font-semibold text-[#94A3B8] hover:text-white"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-lg bg-[#38BDF8] px-4 py-1.5 text-sm font-semibold text-[#070B18] transition hover:bg-[#00E5FF]"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
