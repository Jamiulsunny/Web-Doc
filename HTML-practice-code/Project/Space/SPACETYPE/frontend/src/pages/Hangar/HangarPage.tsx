import React from 'react';
import { SPACESHIPS } from '../../constants/gameData';
import { SpaceRaceScene } from '../../game/scenes/SpaceRaceScene';
import { useGameStore } from '../../store/useGameStore';

export const HangarPage: React.FC = () => {
  const { selectedShipId, setSelectedShip, engineColor, setEngineColor } = useGameStore();
  const activeShip = SPACESHIPS.find((s) => s.id === selectedShipId) || SPACESHIPS[0];

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <h1 className="font-display text-4xl font-bold text-white">Spaceship Hangar</h1>
      <p className="mt-2 text-[#94A3B8]">Inspect and customize your vessel before entering the galaxy.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="glass-panel h-[420px] overflow-hidden rounded-xl lg:col-span-2">
          <SpaceRaceScene
            heroMode
            racers={[{
              id: activeShip.id,
              username: activeShip.name,
              progress: 0,
              primaryColor: activeShip.primaryColor,
              engineColor,
              wpm: 80,
            }]}
          />
        </div>

        <div className="glass-panel flex flex-col justify-between rounded-xl p-6">
          <div>
            <p className="text-xs font-semibold uppercase text-[#38BDF8]">{activeShip.role}</p>
            <h2 className="font-display text-3xl font-bold text-white">{activeShip.name}</h2>
            <p className="mt-2 text-sm text-[#94A3B8]">Status: {activeShip.unlockRequirement}</p>

            <div className="mt-6">
              <div className="text-xs font-semibold uppercase text-[#94A3B8]">Engine Plasma Color</div>
              <div className="mt-2 flex gap-2">
                {['#00E5FF', '#A855F7', '#22C55E', '#F59E0B', '#F43F5E'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setEngineColor(c)}
                    className={`h-8 w-8 rounded-full border-2 ${engineColor === c ? 'border-white' : 'border-transparent'}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        {SPACESHIPS.map((ship) => (
          <button
            key={ship.id}
            onClick={() => setSelectedShip(ship.id)}
            className={`glass-panel rounded-xl p-4 text-left transition ${
              ship.id === selectedShipId ? 'border-[#00E5FF]' : 'hover:border-[#38BDF8]/50'
            }`}
          >
            <div className="font-display text-lg font-bold text-white">{ship.name}</div>
            <div className="text-xs text-[#94A3B8]">{ship.role} · {ship.unlockRequirement}</div>
          </button>
        ))}
      </div>
    </div>
  );
};
