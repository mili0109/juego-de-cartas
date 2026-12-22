import React from 'react';
import { Card } from '../../types';

const SERVER = import.meta.env.VITE_SERVER_URL || 'http://localhost:4000';
const SUIT = { spades: '♠', hearts: '♥', diamonds: '♦', clubs: '♣' };
const FACE: Record<number, string> = { 1: 'A', 11: 'J', 12: 'Q', 13: 'K' };

/** Carta 3D. Sin `card` muestra el dorso (tu propia carta). */
export const Card3D: React.FC<{ card?: Card | null; delay?: number }> = ({ card, delay = 0 }) => {
  // Sigue al puntero para inclinar la carta
  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 36}deg`);
    e.currentTarget.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 30}deg`);
  };
  const reset = (e: React.PointerEvent<HTMLDivElement>) => e.currentTarget.removeAttribute('style');
  const label = card ? FACE[card.value] ?? card.value : '?';

  return (
    <div className="scene" onPointerMove={tilt} onPointerLeave={reset}>
      <div className="float3d" style={{ animationDelay: `${-delay}s` }}>
        <div key={card?.id ?? 'back'} className="deal">
          {!card ? (
            <div className="face back">?</div>
          ) : card.file ? (
            <img className="face object-cover" src={`${SERVER}/uploads/${card.file}`} alt={`${label}${SUIT[card.suit]}`} />
          ) : (
            <div className={`face front ${card.suit === 'hearts' || card.suit === 'diamonds' ? 'red' : ''}`}>
              <b>{label}</b>
              <span>{SUIT[card.suit]}</span>
              <b className="rotate-180 self-end">{label}</b>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
