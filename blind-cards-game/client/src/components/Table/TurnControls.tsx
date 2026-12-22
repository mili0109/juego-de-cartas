import React from 'react';
import { useGame } from '../../hooks/useGame';
import { useSocketContext } from '../../context/SocketContext';

export const TurnControls: React.FC = () => {
  const { room, resolveGuess } = useGame();
  const { socket } = useSocketContext();

  if (!room) return null;

  const active = room.players.find((p) => p.id === room.currentTurnPlayerId);
  if (room.status !== 'in_progress' || !active) return null;

  if (active.id === socket.id) {
    return (
      <div className="bg-slate-800 rounded-xl p-4 text-center text-lg">
        Te preguntan a vos. ¡Adiviná tu carta!
      </div>
    );
  }

  return (
    <div className="bg-slate-800 rounded-xl p-4 space-y-3 text-center">
      <p>Le toca a <strong>{active.gamertag}</strong>. ¿Adivinó su carta?</p>
      <div className="flex gap-3 justify-center">
        <button onClick={() => resolveGuess(active.id, true)} className="chip bg-sky-600">¡Sí adivinó!</button>
        <button onClick={() => resolveGuess(active.id, false)} className="chip bg-rose-600">Falló</button>
      </div>
    </div>
  );
};
