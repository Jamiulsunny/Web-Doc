import React, { useState, useEffect } from 'react';
import { PRACTICE_TEXTS } from '../../constants/gameData';
import { calculateTypingMetrics } from '../../typing/calculations/metrics';
import { RotateCcw } from 'lucide-react';

type ModeKey = keyof typeof PRACTICE_TEXTS;

export const PracticePage: React.FC = () => {
  const [mode, setMode] = useState<ModeKey>('sentence');
  const [duration, setDuration] = useState<number>(60);
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [typed, setTyped] = useState<string>('');
  const [started, setStarted] = useState<boolean>(false);
  const [finished, setFinished] = useState<boolean>(false);

  const targetText = PRACTICE_TEXTS[mode];

  useEffect(() => {
    if (!started || finished) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started, finished]);

  const reset = () => {
    setTyped('');
    setStarted(false);
    setFinished(false);
    setTimeLeft(duration);
  };

  const elapsed = Math.max(1, duration - timeLeft);
  const metrics = calculateTypingMetrics(targetText, typed, elapsed);

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="font-display text-4xl font-bold text-white">Typing Practice</h1>
      <p className="mt-2 text-[#94A3B8]">Sharpen your WPM, CPM, and accuracy across multiple modes.</p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {(['sentence', 'paragraph', 'words'] as ModeKey[]).map((m) => (
          <button
            key={m}
            onClick={() => { setMode(m); reset(); }}
            className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize ${
              mode === m ? 'bg-[#00E5FF] text-[#070B18]' : 'border border-[#26344D] bg-[#10182B] text-[#94A3B8]'
            }`}
          >
            {m}
          </button>
        ))}
        <div className="ml-auto flex gap-2">
          {[15, 30, 60, 120].map((d) => (
            <button
              key={d}
              onClick={() => { setDuration(d); setTimeLeft(d); reset(); }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                duration === d ? 'bg-[#8B5CF6] text-white' : 'border border-[#26344D] bg-[#10182B] text-[#94A3B8]'
              }`}
            >
              {d}s
            </button>
          ))}
        </div>
      </div>

      <div className="glass-panel mt-6 rounded-xl p-8">
        <div className="mb-6 grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
          <div className="rounded-lg bg-[#10182B] p-3">
            <div className="text-xs text-[#94A3B8]">Net WPM</div>
            <div className="font-display text-3xl font-bold text-[#00E5FF]">{metrics.netWpm}</div>
          </div>
          <div className="rounded-lg bg-[#10182B] p-3">
            <div className="text-xs text-[#94A3B8]">Accuracy</div>
            <div className="font-display text-3xl font-bold text-[#22C55E]">{metrics.accuracy}%</div>
          </div>
          <div className="rounded-lg bg-[#10182B] p-3">
            <div className="text-xs text-[#94A3B8]">CPM</div>
            <div className="font-display text-3xl font-bold text-[#A855F7]">{metrics.cpm}</div>
          </div>
          <div className="rounded-lg bg-[#10182B] p-3">
            <div className="text-xs text-[#94A3B8]">Time Left</div>
            <div className="font-display text-3xl font-bold text-[#F59E0B]">{timeLeft}s</div>
          </div>
        </div>

        <div className="rounded-lg border border-[#26344D] bg-[#070B18] p-5 font-mono text-lg leading-relaxed">
          {targetText.split('').map((ch, i) => {
            let color = 'text-[#64748B]';
            if (i < typed.length) color = typed[i] === ch ? 'text-[#22C55E]' : 'text-red-400 bg-red-500/20';
            else if (i === typed.length) color = 'text-[#00E5FF] underline';
            return <span key={i} className={color}>{ch}</span>;
          })}
        </div>

        <input
          disabled={finished}
          value={typed}
          onChange={(e) => {
            if (!started) setStarted(true);
            setTyped(e.target.value);
            if (e.target.value === targetText) setFinished(true);
          }}
          placeholder="Click here and start typing..."
          className="mt-4 w-full rounded-lg border border-[#26344D] bg-[#10182B] px-4 py-3 font-mono text-white outline-none focus:border-[#00E5FF]"
        />

        <div className="mt-4 flex justify-end">
          <button onClick={reset} className="inline-flex items-center gap-2 rounded-lg border border-[#26344D] bg-[#10182B] px-4 py-2 text-sm font-semibold text-white hover:border-[#00E5FF]">
            <RotateCcw className="h-4 w-4" /> Restart
          </button>
        </div>
      </div>
    </div>
  );
};
