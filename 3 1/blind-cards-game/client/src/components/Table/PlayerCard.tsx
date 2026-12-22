import React from 'react';
import { SanitizedPlayer } from '../../types';
import { Card3D } from './Card3D';

interface Props {
  player: SanitizedPlayer;
  isCurrentTurn: boolean;
  isSelf: boolean;
}

export const PlayerCard: React.FC<Props> = ({ player, isCurrentTurn, isSelf }) => (
  <div className={`flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-800 transition duration-500 ${isCurrentTurn ? 'turn' : ''}`}>
    <Card3D card={player.card === 'HIDDEN' ? null : player.card} delay={player.gamertag.length % 5} />
    <p className="font-medium text-center break-all">
      {player.gamertag} {isSelf && <span className="text-emerald-400">(vos)</span>}
    </p>
    <p className="text-sm text-slate-400">Aciertos: {player.guessedCount}</p>
    {!player.connected && <p className="text-sm text-red-400">Desconectado</p>}
  </div>
);
