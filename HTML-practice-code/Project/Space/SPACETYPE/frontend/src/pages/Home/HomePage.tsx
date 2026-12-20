import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, GraduationCap, Keyboard, Users, Trophy, Shield } from 'lucide-react';
import { SpaceRaceScene } from '../../game/scenes/SpaceRaceScene';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#070B18]">
      {/* Hero Section */}
      <section className="relative h-[560px] w-full overflow-hidden border-b border-[#26344D]">
        <div className="absolute inset-0">
          <SpaceRaceScene
            heroMode
            racers={[{ id: 'hero', username: 'Pilot', progress: 0, primaryColor: '#38BDF8', engineColor: '#00E5FF', wpm: 60 }]}
          />
        </div>
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6">
          <p className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#10182B]/80 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#00E5FF]">
            Learn to Type. Race Through Space. Become a Legend.
          </p>
          <h1 className="max-w-2xl font-display text-4xl font-bold leading-tight text-white md:text-6xl">
            YOUR KEYBOARD. <span className="text-[#38BDF8]">YOUR SHIP.</span> YOUR GALAXY.
          </h1>
          <p className="mt-4 max-w-xl text-base text-[#94A3B8] md:text-lg">
            Master your typing skills, challenge players around the world, and race through the galaxy in an epic multiplayer typing experience.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/space-race" className="inline-flex items-center gap-2 rounded-lg bg-[#00E5FF] px-6 py-3 font-semibold text-[#070B18] transition hover:bg-[#38BDF8]">
              <Rocket className="h-4 w-4" /> START RACING
            </Link>
            <Link to="/learn" className="inline-flex items-center gap-2 rounded-lg border border-[#38BDF8] bg-[#10182B]/80 px-6 py-3 font-semibold text-white transition hover:bg-[#131F35]">
              <GraduationCap className="h-4 w-4" /> LEARN TO TYPE
            </Link>
            <Link to="/practice" className="inline-flex items-center gap-2 rounded-lg border border-[#26344D] bg-[#10182B]/80 px-6 py-3 font-semibold text-[#94A3B8] transition hover:text-white">
              <Keyboard className="h-4 w-4" /> PRACTICE NOW
            </Link>
          </div>
        </div>
      </section>

      {/* Modes Section */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="font-display text-3xl font-bold text-white">Explore Game Modes</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-4">
          {[
            { icon: GraduationCap, title: 'Beginner Academy', desc: '8 structured space missions teaching home row to full speed.', to: '/learn' },
            { icon: Keyboard, title: 'Typing Practice', desc: 'Time, word, sentence, and paragraph drills with live WPM.', to: '/practice' },
            { icon: Users, title: 'Multiplayer Racing', desc: 'Real-time 4, 5, 6, or 8 player races powered by Socket.IO.', to: '/space-race' },
            { icon: Trophy, title: 'Global Leaderboard', desc: 'Compete for top WPM, accuracy, and Galactic Legend rank.', to: '/leaderboard' },
          ].map((m) => (
            <Link key={m.title} to={m.to} className="glass-panel group rounded-xl p-6 transition hover:border-[#00E5FF]">
              <m.icon className="h-8 w-8 text-[#00E5FF] transition group-hover:scale-110" />
              <h3 className="mt-4 font-display text-xl font-bold text-white">{m.title}</h3>
              <p className="mt-2 text-sm text-[#94A3B8]">{m.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#26344D] bg-[#10182B]/60 py-8 text-center text-sm text-[#94A3B8]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <span className="flex items-center gap-2 font-display font-bold text-white">
            <Shield className="h-4 w-4 text-[#00E5FF]" /> SPACETYPE
          </span>
          <span>Learn → Practice → Launch → Race → Compete → Conquer</span>
        </div>
      </footer>
    </div>
  );
};
