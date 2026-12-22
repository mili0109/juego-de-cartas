# Blind Cards 🃏

Juego de cartas ciegas multijugador en tiempo real (similar a *Hanabi* / *Blind Man's Buff*), con chat de texto y chat de voz.

Implementado según la arquitectura documentada:
- **Frontend:** React + Vite + TypeScript, Tailwind CSS, `socket.io-client`, `@livekit/components-react`
- **Backend:** Node.js + TypeScript, Express, `socket.io`, `livekit-server-sdk`, `multer` + `adm-zip`

## Estructura

```
blind-cards-game/
├── client/   # App React (Vite + TS)
└── server/   # Servidor Node/Express + Socket.io + LiveKit
```

## Puesta en marcha

### 1. Servidor

```bash
cd server
npm install
cp .env.example .env
# completar LIVEKIT_API_KEY, LIVEKIT_API_SECRET y LIVEKIT_URL en .env
npm run dev
```

El servidor queda escuchando en `http://localhost:4000`.

### 2. Cliente

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

El cliente queda disponible en `http://localhost:5173`.

## Flujo del juego

1. El jugador elige un **gamertag** (persistido en `localStorage`).
2. Puede **crear una sala** (pública/privada, 3-8 jugadores, baraja estándar o personalizada vía ZIP) o **unirse** a una sala pública o mediante código de 6 caracteres.
3. El anfitrión inicia la partida cuando hay al menos 3 jugadores: el servidor reparte una carta por jugador, ocultando siempre la carta propia de cada uno.
4. En su turno, el jugador activo selecciona a un oponente (le da una pista por voz/chat) y luego marca si **adivinó** o **no adivinó**:
   - **Adivinó:** se descarta la carta, el oponente roba una nueva y el jugador activo retiene el turno.
   - **No adivinó:** el turno pasa al jugador que intentó adivinar.
5. La partida termina cuando se agota el mazo o alguien alcanza el puntaje de victoria configurado.

## Notas de seguridad

El servidor nunca envía a un jugador el valor real de su propia carta — el estado se "sanitiza" (`GameEngine.sanitizeForPlayer`) antes de transmitirse a cada socket individualmente, evitando trampas inspeccionando el tráfico de red o el estado de React.

## Mazos personalizados

Deben subirse como `.zip` conteniendo `deck.json` (con exactamente 52 cartas, 13 por palo) y una carpeta `cards/` con las imágenes referenciadas. El validador (`server/src/utils/deckValidator.ts`) rechaza mazos incompletos, duplicados o con imágenes faltantes.

## Pendientes / posibles extensiones

- Autenticación de cuentas persistentes (actualmente juego rápido por gamertag).
- Persistencia de salas en base de datos (actualmente en memoria del proceso).
- Reconexión automática de jugadores tras cortes de red.
