import React, { useState } from 'react';
import { ACADEMY_LESSONS, Lesson } from '../../constants/gameData';
import { calculateTypingMetrics } from '../../typing/calculations/metrics';
import { CheckCircle2, ArrowLeft } from 'lucide-react';

export const LearnPage: React.FC = () => {
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [typed, setTyped] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const handleInput = (value: string) => {
    if (!activeLesson) return;
    if (!startTime) setStartTime(Date.now());
    setTyped(value);
    if (value === activeLesson.text && !completedIds.includes(activeLesson.id)) {
      setCompletedIds((prev) => [...prev, activeLesson.id]);
    }
  };

  if (activeLesson) {
    const elapsed = startTime ? (Date.now() - startTime) / 1000 : 1;
    const metrics = calculateTypingMetrics(activeLesson.text, typed, elapsed);
    const done = typed === activeLesson.text;

    return (
      <div className="mx-auto max-w-4xl px-6 py-10">
        <button
          onClick={() => { setActiveLesson(null); setTyped(''); setStartTime(null); }}
          className="mb-6 inline-flex items-center gap-2 text-sm text-[#38BDF8] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Academy
        </button>

        <div className="glass-panel rounded-xl p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#00E5FF]">Level 0{activeLesson.level}</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-white">{activeLesson.title}</h1>
          <p className="mt-1 text-sm text-[#94A3B8]">Focus Keys: {activeLesson.focusKeys.join(' · ')}</p>

          <div className="mt-6 rounded-lg border border-[#26344D] bg-[#070B18] p-5 font-mono text-xl leading-relaxed tracking-wide">
            {activeLesson.text.split('').map((ch, i) => {
              let color = 'text-[#64748B]';
              if (i < typed.length) color = typed[i] === ch ? 'text-[#22C55E]' : 'text-red-400 bg-red-500/20';
              else if (i === typed.length) color = 'text-[#00E5FF] underline';
              return <span key={i} className={color}>{ch}</span>;
            })}
          </div>

          <input
            autoFocus
            value={typed}
            onChange={(e) => handleInput(e.target.value)}
            placeholder="Start typing the mission text..."
            className="mt-4 w-full rounded-lg border border-[#26344D] bg-[#10182B] px-4 py-3 font-mono text-white outline-none focus:border-[#00E5FF]"
          />

          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            <div className="rounded-lg bg-[#10182B] p-3">
              <div className="text-xs text-[#94A3B8]">WPM</div>
              <div className="font-display text-2xl font-bold text-[#00E5FF]">{metrics.netWpm}</div>
            </div>
            <div className="rounded-lg bg-[#10182B] p-3">
              <div className="text-xs text-[#94A3B8]">Accuracy</div>
              <div className="font-display text-2xl font-bold text-[#22C55E]">{metrics.accuracy}%</div>
            </div>
            <div className="rounded-lg bg-[#10182B] p-3">
              <div className="text-xs text-[#94A3B8]">Progress</div>
              <div className="font-display text-2xl font-bold text-[#A855F7]">{metrics.progress}%</div>
            </div>
          </div>

          {done && (
            <div className="mt-6 rounded-lg border border-[#22C55E]/40 bg-[#22C55E]/10 p-4 text-center text-[#22C55E]">
              Mission Complete! +{activeLesson.xpReward} XP Awarded.
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="font-display text-4xl font-bold text-white">Beginner Typing Academy</h1>
      <p className="mt-2 text-[#94A3B8]">Complete space missions to master keyboard layout, finger placement, and accuracy.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {ACADEMY_LESSONS.map((lesson) => {
          const completed = completedIds.includes(lesson.id);
          return (
            <button
              key={lesson.id}
              onClick={() => setActiveLesson(lesson)}
              className="glass-panel flex flex-col justify-between rounded-xl p-5 text-left transition hover:border-[#00E5FF]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-[#38BDF8]">Level 0{lesson.level}</span>
                  {completed && <CheckCircle2 className="h-4 w-4 text-[#22C55E]" />}
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-white">{lesson.title}</h2>
                <p className="mt-1 text-sm text-[#94A3B8]">{lesson.subtitle}</p>
              </div>
              <div className="mt-4 text-xs font-semibold text-[#F59E0B]">+{lesson.xpReward} XP</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
