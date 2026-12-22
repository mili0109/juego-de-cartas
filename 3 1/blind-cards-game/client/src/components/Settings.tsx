import React, { useEffect, useState } from 'react';

// Cada paleta: fondo, panel, control, acento, remolino A, remolino B (RGB)
const THEMES: Record<string, string[]> = {
  Balatro: ['24 36 38', '55 66 68', '79 99 103', '253 95 85', '0 157 255', '254 95 85'],
  Azulgrana: ['14 16 48', '29 34 82', '49 56 118', '165 0 68', '0 77 152', '165 0 68'],
  Morado: ['28 14 46', '50 28 78', '78 48 114', '147 70 220', '111 45 189', '201 92 222'],
  Tapete: ['10 40 30', '22 62 48', '38 90 70', '214 135 20', '23 133 96', '8 70 52'],
  Atardecer: ['44 20 30', '74 34 46', '112 54 62', '222 90 40', '240 130 50', '150 40 90'],
};
const VARS = ['--bg', '--panel', '--ctl', '--acc', '--s1', '--s2'];

export const Settings: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'Balatro');
  const [blur, setBlur] = useState(() => Number(localStorage.getItem('blur') ?? 8));

  useEffect(() => {
    const root = document.documentElement.style;
    (THEMES[theme] ?? THEMES.Balatro).forEach((v, i) => root.setProperty(VARS[i], v));
    root.setProperty('--blur', `${blur}px`);
    localStorage.setItem('theme', theme);
    localStorage.setItem('blur', String(blur));
  }, [theme, blur]);

  return (
    <>
      <div className="swirl" aria-hidden />
      <button onClick={() => setOpen(!open)} aria-label="Ajustes" className="chip bg-slate-700 fixed top-3 right-3 z-20 text-xl">⚙️</button>
      {open && (
        <div className="fixed top-16 right-3 z-20 w-60 bg-slate-800 rounded-xl p-4 space-y-2">
          <p>Colores</p>
          {Object.entries(THEMES).map(([name, c]) => (
            <button key={name} onClick={() => setTheme(name)} aria-pressed={name === theme}
              className={`w-full flex items-center gap-2 rounded-lg p-2 ${name === theme ? 'bg-slate-700' : ''}`}>
              {[c[3], c[4], c[1]].map((x, i) => (
                <i key={i} className="w-4 h-4 rounded-full" style={{ background: `rgb(${x})` }} />
              ))}
              {name}
            </button>
          ))}
          <label className="block pt-2">
            Difuminado del fondo
            <input type="range" min={0} max={30} value={blur} onChange={(e) => setBlur(Number(e.target.value))} className="w-full" />
          </label>
        </div>
      )}
    </>
  );
};
