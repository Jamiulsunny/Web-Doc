import React, { useState } from 'react';
import { SpaceRaceScene } from '../../game/scenes/SpaceRaceScene';
import { PRACTICE_TEXTS } from '../../constants/gameData';
import { calculateTypingMetrics } from '../../typing/calculations/metrics';
import { useGameStore } from '../../store/useGameStore';

export const SpaceRacePage: React.FC = () => {
  const { engineColor } = useGameStore();
  const raceText = PRACTICE_TEXTS.sentence;
  const [typed, setTyped] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const elapsed = startTime ? Math.max(1, (Date.now() - startTime) / 1000) : 1;
  const metrics = calculateTypingMetrics(raceText, typed, elapsed);

  const handleChange = (val: string) => {
    if (!startTime) setStartTime(Date.now());
    setTyped(val);
    if (val === raceText) setFinished(true);
  };

  return (
    <div className="relative h-[calc(100vh-61px)] w-full overflow-hidden bg-[#070B18]">
      <SpaceRaceScene
        racers={[
          {
            id: 'player',
            username: 'You',
            progress: metrics.progress,
            primaryColor: '#38BDF8',
            engineColor,
            wpm: metrics.netWpm,
          },
        ]}
      />

      {/* Racing HUD Overlay */}
      <div className="pointer-events-none absolute inset-x-0 top-4 mx-auto flex max-w-5xl justify-between px-4">
        <div className="glass-panel rounded-lg px-4 py-2 text-center">
          <div className="text-[11px] uppercase text-[#94A3B8]">WPM</div>
          <div className="font-display text-2xl font-bold text-[#00E5FF]">{metrics.netWpm}</div>
        </div>
        <div className="glass-panel rounded-lg px-4 py-2 text-center">
          <div className="text-[11px] uppercase text-[#94A3B8]">Progress</div>
          <div className="font-display text-2xl font-bold text-[#A855F7]">{metrics.progress}%</div>
        </div>
        <div className="glass-panel rounded-lg px-4 py-2 text-center">
          <div className="text-[11px] uppercase text-[#94A3B8]">Accuracy</div>
          <div className="font-display text-2xl font-bold text-[#22C55E]">{metrics.accuracy}%</div>
        </div>
      </div>

      {/* Typing Panel */}
      <div className="absolute inset-x-0 bottom-6 mx-auto max-w-4xl px-4">
        <div className="glass-panel rounded-xl p-5">
          <div className="mb-3 font-mono text-base leading-relaxed">
            {raceText.split('').map((ch, i) => {
              let color = 'text-[#94A3B8]';
              if (i < typed.length) color = typed[i] === ch ? 'text-[#22C55E]' : 'text-red-400 bg-red-500/20';
              else if (i === typed.length) color = 'text-[#00E5FF] underline';
              return <span key={i} className={color}>{ch}</span>;
            })}
          </div>
          <input
            autoFocus
            disabled={finished}
            value={typed}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Launch your ship by typing..."
            className="w-full rounded-lg border border-[#26344D] bg-[#070B18] px-4 py-2.5 font-mono text-white outline-none focus:border-[#00E5FF]"
          />
          {finished && (
            <div className="mt-3 flex items-center justify-between text-sm text-[#22C55E]">
              <span>Finish Line Crossed! {metrics.netWpm} WPM · {metrics.accuracy}% Accuracy</span>
              <button
                onClick={() => { setTyped(''); setStartTime(null); setFinished(false); }}
                className="rounded-lg bg-[#00E5FF] px-3 py-1 font-semibold text-[#070B18]"
              >
                Race Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
