import { useState } from "react";
import { Heart, Sparkles, Flower2, ChevronDown } from "lucide-react";

const plans = "No te prometo cosas imposibles ni te pongo fechas que no puedo cumplir. Pero sí te digo lo que quiero de verdad: quiero ir a verte en persona, quiero darte ese abrazo que llevamos tanto tiempo esperando, quiero sentarnos a hablar sin una pantalla en medio, quiero verte sonreír de cerca y no solo imaginarlo. Quiero compartir contigo un día entero, sin apuro, sin reloj, solo nosotros dos. No sé cuándo, pero sí sé que lo quiero contigo.";

const calm = "Si algún día te sientes confundida, si la cabeza te da vueltas o si de repente dudas de todo, quiero que sepas que no tienes que apurarte ni decidir nada hoy. No te voy a presionar ni te voy a pedir que me creas por lo que te digo, sino que me dejes demostrártelo con hechos, con calma y con respeto. Respira, mi amor. Yo voy a estar aquí, sin prisa, porque lo que siento por ti no es un juego ni algo pasajero. Tómate tu tiempo, que yo sé esperar.";

const future = "Algún día, si tú también lo quieres y cuando los dos estemos listos, me encantaría construir algo real contigo. Me gustaría imaginar un futuro donde seamos uno para el otro, donde podamos vivir juntos, formar una familia y hasta tener una hija, como tantas veces te lo he dicho. No te lo digo para presionarte ni para que me prometas nada hoy. Te lo digo porque quiero que sepas que mis intenciones son serias y que lo que siento por ti no es para un rato. Quiero que confíes en mí poquito a poco, a tu ritmo, y que sepas que contigo sí quiero algo de verdad.";

const planPairs = [
  { word: "Darte un abrazo", icon: "🫂" },
  { word: "Verte sonreír", icon: "👁️" },
  { word: "Hablar sin pantalla", icon: "📱" },
  { word: "Caminar juntos", icon: "👣" },
  { word: "Compartir un café", icon: "☕" },
  { word: "Ver el atardecer", icon: "🌅" },
];

function PlanMatchGame({ onComplete }: { onComplete: () => void }) {
  const [word, setWord] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState(false);
  const [busy, setBusy] = useState(false);
  function chooseIcon(icon: string) {
    if (!word || busy || matched.includes(word)) return;
    const pair = planPairs.find(item => item.word === word);
    if (pair?.icon === icon) {
      setBusy(true);
      window.setTimeout(() => {
        const next = [...matched, word];
        setMatched(next);
        setWord(null);
        setWrong(false);
        setBusy(false);
        if (next.length === planPairs.length) window.setTimeout(onComplete, 650);
      }, 420);
    } else {
      setWrong(true);
      setWord(null);
      window.setTimeout(() => setWrong(false), 800);
    }
  }
  return <div className="glass shadow-soft mx-auto my-10 max-w-2xl rounded-3xl p-5 text-center sm:p-8 animate-unlock">
    <div className="mb-3 text-3xl">💞</div><h3 className="font-display text-2xl font-semibold">Unamos nuestros planes</h3>
    <p className="mt-2 text-sm text-muted-foreground">Toca una palabra y luego su dibujo para unirlos</p>
    <div className="mx-auto mt-5 grid max-w-lg grid-cols-2 gap-3">
      <div className="grid gap-3">{planPairs.map(item => <button key={item.word} type="button" disabled={busy || matched.includes(item.word)} onClick={() => setWord(item.word)} className={`min-h-14 rounded-2xl border px-3 py-3 text-sm font-semibold transition-all duration-300 ${matched.includes(item.word) ? "border-green-400/50 bg-green-400/10 text-green-700" : word === item.word ? "border-pink bg-pink/20 text-pink scale-[1.02]" : "border-pink/20 bg-pink/5"}`}>{matched.includes(item.word) ? "✓ " : ""}{item.word}</button>)}</div>
      <div className="grid gap-3">{[...planPairs].reverse().map(item => <button key={item.icon} type="button" disabled={busy || matched.includes(item.word)} onClick={() => chooseIcon(item.icon)} aria-label={`Dibujo para unir: ${item.word}`} className={`min-h-14 rounded-2xl border text-2xl transition-all duration-300 active:scale-95 ${matched.includes(item.word) ? "border-green-400/50 bg-green-400/10" : "border-pink/20 bg-pink/5 hover:bg-pink/10"}`}>{matched.includes(item.word) ? "✓" : item.icon}</button>)}</div>
    </div>
    <p className="mt-4 text-sm font-medium text-pink">{matched.length} de 6 uniones correctas</p>
    {wrong ? <p role="status" className="mt-2 text-sm text-pink">¡No pasa nada! Prueba con otro dibujo. 💗</p> : null}
    {matched.length === 6 ? <p className="mt-3 animate-unlock font-semibold text-pink">¡Todos nuestros planes unidos! ✨</p> : null}
  </div>;
}

// Tres laberintos crecientes: cada uno tiene desvíos y callejones sin salida.
function makeMaze(size: number, seed: number) {
  const grid = Array.from({ length: size }, () => Array(size).fill("#"));
  let state = seed;
  const random = (max: number) => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state % max;
  };
  const stack: Array<[number, number]> = [[1, 1]];
  grid[1]![1] = ".";
  const visited = new Set(["1,1"]);
  while (stack.length) {
    const [r, c] = stack[stack.length - 1]!;
    const choices: Array<[number, number]> = [];
    for (const [dr, dc] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) {
      const nr = r + dr, nc = c + dc;
      if (nr > 0 && nr < size - 1 && nc > 0 && nc < size - 1 && !visited.has(`${nr},${nc}`)) choices.push([nr, nc]);
    }
    if (!choices.length) { stack.pop(); continue; }
    const [nr, nc] = choices[random(choices.length)]!;
    grid[(r + nr) / 2]![(c + nc) / 2] = ".";
    grid[nr]![nc] = ".";
    visited.add(`${nr},${nc}`);
    stack.push([nr, nc]);
  }
  grid[1]![1] = "S";
  grid[size - 2]![size - 2] = "E";
  return grid.map(row => row.join(""));
}

const mazeStages = [
  { name: "Nivel 1 · Un primer paseo", map: makeMaze(11, 27) },
  { name: "Nivel 2 · Muchos desvíos", map: makeMaze(13, 81) },
  { name: "Nivel 3 · El camino más largo", map: makeMaze(15, 143) },
];

function MazeGame({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState(0);
  const [position, setPosition] = useState({ row: 1, col: 1 });
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const maze = mazeStages[stage]!.map;
  function move(rowDelta: number, colDelta: number) {
    if (won || transitioning) return;
    const row = position.row + rowDelta, col = position.col + colDelta;
    if (row < 0 || row >= maze.length || col < 0 || col >= maze.length) return;
    if (maze[row]![col] === "#") return;
    setPosition({ row, col });
    setMoves(value => value + 1);
    if (maze[row]![col] === "E") {
      if (stage === mazeStages.length - 1) {
        setWon(true);
        window.setTimeout(onComplete, 900);
      } else {
        setTransitioning(true);
        window.setTimeout(() => {
          setStage(value => value + 1);
          setPosition({ row: 1, col: 1 });
          setTransitioning(false);
        }, 550);
      }
    }
  }
  function moveTo(row: number, col: number) {
    const distance = Math.abs(row - position.row) + Math.abs(col - position.col);
    if (distance === 1) move(row - position.row, col - position.col);
  }
  function handleKey(event: React.KeyboardEvent<HTMLDivElement>) {
    const keys: Record<string, [number, number]> = {
      ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1],
    };
    const delta = keys[event.key];
    if (delta) { event.preventDefault(); move(delta[0], delta[1]); }
  }
  return <div className="glass shadow-soft mx-auto my-10 max-w-2xl rounded-3xl p-5 text-center sm:p-8 animate-unlock">
    <div className="mb-3 text-3xl">🐱</div>
    <h3 className="font-display text-2xl font-semibold">Ayudemos al gatito a llegar</h3>
    <p className="mt-2 text-sm text-muted-foreground">Lleva al gatito hasta la salida</p>
    <p className="mt-2 text-xs text-muted-foreground">Hay tres niveles cada vez más largos, con desvíos y callejones sin salida. Avanza casilla por casilla sin atravesar las paredes.</p>
    <div className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold text-pink">{mazeStages.map((item, i) => <span key={item.name} className={`rounded-full px-3 py-1.5 ${i <= stage ? "bg-pink/20 text-pink" : "bg-muted/40 text-muted-foreground"}`}>{i + 1}</span>)}</div>
    <p className="mt-3 text-sm font-semibold text-foreground">{mazeStages[stage]!.name}</p>
    <div className="mx-auto mt-3 grid w-full max-w-[22rem] gap-[2px] rounded-2xl border border-pink/20 bg-pink/10 p-2" style={{ gridTemplateColumns: `repeat(${maze.length}, minmax(0, 1fr))` }} role="group" aria-label={`Laberinto del gatito, ${mazeStages[stage]!.name}`} tabIndex={0} onKeyDown={handleKey}>
      {maze.map((line, row) => line.split("").map((cell, col) => {
        const isCat = position.row === row && position.col === col;
        const isExit = cell === "E", wall = cell === "#";
        return <button key={`${stage}-${row}-${col}`} type="button" disabled={wall || won} onClick={() => moveTo(row, col)} aria-label={isCat ? "Gatito" : isExit ? "Salida" : wall ? "Pared" : "Camino"} className={`flex aspect-square items-center justify-center rounded-[3px] text-[clamp(9px,2.6vw,19px)] transition-all duration-200 ${wall ? "bg-rose-300/70" : "bg-background/90"} ${isExit ? "border border-emerald-400 bg-emerald-100/80" : ""} ${isCat ? "z-10 scale-110 bg-pink/25 shadow-md ring-2 ring-pink/60" : ""}`}>
          {isCat ? "🐱" : isExit ? "🏁" : ""}
        </button>;
      }))}
    </div>
    <p className="mt-3 text-sm font-medium text-pink">Pasos dados: {moves}</p>
    <div className="mx-auto mt-4 grid max-w-48 grid-cols-3 gap-2" aria-label="Controles para mover al gatito">
      <span />
      <button type="button" disabled={won} onClick={() => move(-1, 0)} aria-label="Mover arriba" className="min-h-12 rounded-xl border border-pink/25 bg-pink/10 text-xl transition active:scale-90">↑</button>
      <span />
      <button type="button" disabled={won} onClick={() => move(0, -1)} aria-label="Mover izquierda" className="min-h-12 rounded-xl border border-pink/25 bg-pink/10 text-xl transition active:scale-90">←</button>
      <button type="button" disabled={won} onClick={() => move(1, 0)} aria-label="Mover abajo" className="min-h-12 rounded-xl border border-pink/25 bg-pink/10 text-xl transition active:scale-90">↓</button>
      <button type="button" disabled={won} onClick={() => move(0, 1)} aria-label="Mover derecha" className="min-h-12 rounded-xl border border-pink/25 bg-pink/10 text-xl transition active:scale-90">→</button>
    </div>
    {won ? <p role="status" className="mt-4 animate-unlock font-semibold text-pink">¡El gatito encontró la salida de los tres niveles! 🐱💗</p> : null}
  </div>;
}

const houseSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#d9f3ff"/><stop offset="1" stop-color="#fff5dc"/></linearGradient><linearGradient id="wall" x2="0" y2="1"><stop stop-color="#fff0b8"/><stop offset="1" stop-color="#f4c96d"/></linearGradient></defs><rect width="300" height="300" fill="url(#sky)"/><circle cx="247" cy="48" r="23" fill="#ffe18a"/><path d="M0 250 Q70 224 145 250 T300 245 V300 H0" fill="#9acb89"/><rect x="72" y="128" width="156" height="132" rx="7" fill="url(#wall)" stroke="#b87554" stroke-width="5"/><path d="M48 137 L150 48 L252 137 Z" fill="#df6b6b" stroke="#9c4853" stroke-width="7" stroke-linejoin="round"/><path d="M206 90 V42 H232 V113" fill="#d98a79" stroke="#9c4853" stroke-width="5"/><rect x="94" y="157" width="42" height="42" rx="4" fill="#9bd8ed" stroke="#fff8df" stroke-width="7"/><path d="M115 157 V199 M94 178 H136" stroke="#fff8df" stroke-width="4"/><rect x="166" y="181" width="39" height="79" rx="18" fill="#9b6650" stroke="#f7e4bd" stroke-width="5"/><circle cx="194" cy="221" r="3" fill="#ffe6a3"/><path d="M150 48 L150 137 M48 137 H252" stroke="#f6b0a5" stroke-width="3" opacity=".5"/><circle cx="48" cy="231" r="14" fill="#f28aa7"/><circle cx="260" cy="229" r="16" fill="#f28aa7"/><path d="M48 246 V260 M260 244 V260" stroke="#568e60" stroke-width="5"/><text x="150" y="287" text-anchor="middle" font-size="15" fill="#7b4c55" font-family="Georgia">nuestro hogar ♡</text></svg>`;
const houseArt = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(houseSvg);
const houseParts = Array.from({ length: 9 }, (_, index) => ({ id: index, row: Math.floor(index / 3), col: index % 3 }));

function puzzlePiecePath(row: number, col: number) {
  const horizontal = (r: number, c: number) => (r + c) % 2 === 0 ? 1 : -1;
  const vertical = (r: number, c: number) => (r + c) % 2 === 0 ? -1 : 1;
  const top = row === 0 ? 0 : -horizontal(row - 1, col);
  const right = col === 2 ? 0 : vertical(row, col);
  const bottom = row === 2 ? 0 : horizontal(row, col);
  const left = col === 0 ? 0 : -vertical(row, col - 1);
  const topEdge = top === 0 ? "L90 10" : `L36 10 C36 ${10 - top * 12} 64 ${10 - top * 12} 64 10 L90 10`;
  const rightEdge = right === 0 ? "L90 90" : `L90 36 C${90 + right * 12} 36 ${90 + right * 12} 64 90 64 L90 90`;
  const bottomEdge = bottom === 0 ? "L10 90" : `L64 90 C64 ${90 + bottom * 12} 36 ${90 + bottom * 12} 36 90 L10 90`;
  const leftEdge = left === 0 ? "L10 10 Z" : `L10 64 C${10 - left * 12} 64 ${10 - left * 12} 36 10 36 L10 10 Z`;
  return `M10 10 ${topEdge} ${rightEdge} ${bottomEdge} ${leftEdge}`;
}

function PuzzlePiece({ row, col, className = "", instanceId }: { row: number; col: number; className?: string; instanceId: string }) {
  const clipId = `piece-${instanceId}`;
  const path = puzzlePiecePath(row, col);
  return <svg viewBox="-6 -6 112 112" className={className} aria-hidden="true">
    <defs><clipPath id={clipId}><path d={path} /></clipPath></defs>
    <image href={houseArt} x={-col * 100} y={-row * 100} width="300" height="300" preserveAspectRatio="none" clipPath={`url(#${clipId})`} />
    <path d={path} fill="none" stroke="#a85b71" strokeWidth="2.2" />
  </svg>;
}

function HouseGame({ onComplete }: { onComplete: () => void }) {
  const [placed, setPlaced] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [wrong, setWrong] = useState(false);
  const [busy, setBusy] = useState(false);
  function place(slot: number, part = selected) {
    if (part === null || busy || placed.includes(slot)) return;
    if (part !== slot) {
      setWrong(true);
      setSelected(null);
      window.setTimeout(() => setWrong(false), 850);
      return;
    }
    setBusy(true);
    setWrong(false);
    window.setTimeout(() => {
      const next = [...placed, slot];
      setPlaced(next);
      setSelected(null);
      setBusy(false);
      if (next.length === houseParts.length) window.setTimeout(onComplete, 900);
    }, 360);
  }
  const isPlaced = (id: number) => placed.includes(id);
  return <div className="glass shadow-soft mx-auto my-10 max-w-2xl rounded-3xl p-5 text-center sm:p-8 animate-unlock">
    <div className="mb-3 text-3xl">🏡</div>
    <h3 className="font-display text-2xl font-semibold">Construyamos nuestro rinconcito</h3>
    <p className="mt-2 text-sm text-muted-foreground">Arma la casita con las piezas del rompecabezas</p>
    <p className="mt-2 text-xs text-muted-foreground">Toca una pieza y luego su lugar en la casita. También puedes arrastrarla. ¡Son 9 piezas con forma de puzzle!</p>
    <div className="mx-auto mt-5 grid w-full max-w-[19rem] grid-cols-3 gap-1 rounded-2xl border-2 border-pink/30 bg-sky-100/20 p-2">
      {houseParts.map(part => <button key={part.id} type="button" disabled={isPlaced(part.id) || busy} onClick={() => place(part.id)} onDragOver={event => event.preventDefault()} onDrop={event => { event.preventDefault(); const dragged = Number(event.dataTransfer.getData("text/plain")); if (Number.isInteger(dragged)) place(part.id, dragged); }} aria-label={`Lugar de la pieza ${part.id + 1}`} className={`aspect-square min-w-0 overflow-visible rounded-md transition-all duration-300 ${isPlaced(part.id) ? "bg-transparent" : "border border-dashed border-pink/30 bg-background/35 hover:bg-pink/10"}`}>
        {isPlaced(part.id) ? <PuzzlePiece row={part.row} col={part.col} instanceId={`board-${part.id}`} className="h-full w-full animate-unlock" /> : <span className="text-xs text-muted-foreground/60">?</span>}
      </button>)}
    </div>
    <p className="mt-5 text-sm font-medium text-pink">Piezas del rompecabezas</p>
    <div className="mx-auto mt-3 grid max-w-sm grid-cols-3 gap-2">
      {[...houseParts].sort((a, b) => ((a.id * 7 + 4) % 9) - ((b.id * 7 + 4) % 9)).map(part => <button key={part.id} type="button" draggable={!isPlaced(part.id) && !busy} disabled={isPlaced(part.id) || busy} onDragStart={event => { event.dataTransfer.setData("text/plain", String(part.id)); setSelected(part.id); }} onDragEnd={() => setSelected(null)} onClick={() => setSelected(current => current === part.id ? null : part.id)} aria-pressed={selected === part.id} className={`aspect-square min-w-0 rounded-xl p-1 transition-all duration-300 active:scale-95 ${selected === part.id ? "bg-pink/20 ring-2 ring-pink" : "bg-pink/5 hover:bg-pink/10"} ${isPlaced(part.id) ? "opacity-20" : ""}`}>
        <PuzzlePiece row={part.row} col={part.col} instanceId={`tray-${part.id}`} className="h-full w-full drop-shadow-sm" />
      </button>)}
    </div>
    <p className="mt-4 text-sm font-medium text-pink">{placed.length} de 9 piezas encajadas</p>
    {selected !== null ? <p className="mt-1 text-xs text-muted-foreground">Pieza seleccionada: {selected + 1}. Ahora toca el lugar que le corresponde.</p> : null}
    {wrong ? <p role="status" className="mt-2 text-sm text-pink">Esa pieza pertenece a otro lugar. ¡Prueba otra vez! 💗</p> : null}
    {placed.length === 9 ? <p className="mt-3 animate-unlock font-semibold text-pink">¡Nuestra casita está completa! 🏡💗</p> : null}
  </div>;
}

export function ClosingSections() {
  const [showCalm, setShowCalm] = useState(false);
  const [plansUnlocked, setPlansUnlocked] = useState(false);
  const [calmUnlocked, setCalmUnlocked] = useState(false);
  const [futureUnlocked, setFutureUnlocked] = useState(false);

  return (
    <div className="relative overflow-hidden">
      {!plansUnlocked ? <PlanMatchGame onComplete={() => setPlansUnlocked(true)} /> : null}
      {plansUnlocked ? <section id="lo-que-quiero-hacer" aria-labelledby="quiero-hacer-title" className="scroll-mt-8 px-5 py-16 sm:py-24 animate-unlock">
        <div className="mx-auto max-w-3xl">
          <div className="mb-7 text-center"><p className="font-script text-2xl text-pink">Un día, cerquita de ti</p><h2 id="quiero-hacer-title" className="mt-1 font-display text-3xl font-semibold sm:text-4xl">Lo que quiero hacer contigo</h2><div className="mx-auto mt-4 flex items-center justify-center gap-2 text-pink" aria-hidden="true"><Heart className="size-4 fill-pink/20" /><span className="h-px w-12 bg-pink/30" /><Heart className="size-4 fill-pink/20" /></div></div>
          <article className="glass shadow-soft rounded-3xl p-6 sm:p-9"><div className="mb-5 flex justify-center gap-3 text-2xl" aria-hidden="true"><span>🌷</span><span>💗</span><span>✨</span></div><p className="text-base leading-8 text-foreground/90 sm:text-lg sm:leading-9">{plans}</p><p className="mt-6 text-center font-script text-2xl text-pink">A tu lado, sin apuro. ❤️</p></article>
        </div>
      </section> : null}

      {plansUnlocked && !calmUnlocked ? <MazeGame onComplete={() => setCalmUnlocked(true)} /> : null}
      {calmUnlocked ? <section id="mensaje-calma" aria-labelledby="mensaje-calma-title" className="scroll-mt-8 px-5 py-16 sm:py-24 animate-unlock">
        <div className="mx-auto max-w-3xl"><div className="mb-7 text-center"><p className="font-script text-2xl text-pink">Cuando lo necesites</p><h2 id="mensaje-calma-title" className="mt-1 font-display text-3xl font-semibold sm:text-4xl">Un mensaje para cuando tengas miedo o dudes</h2></div>
          <div className="glass shadow-soft rounded-3xl p-6 text-center sm:p-9"><div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-pink/10 text-pink"><Heart className="size-7 fill-pink/20" /></div>
            <button type="button" aria-expanded={showCalm} aria-controls="mensaje-calma-content" onClick={() => setShowCalm(value => !value)} className="bg-love shadow-glow inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-primary-foreground transition-transform hover:scale-[1.02] active:scale-95">{showCalm ? "Guardar este mensaje" : "Toca aquí si necesitas calma"}<ChevronDown className={`size-4 transition-transform duration-300 ${showCalm ? "rotate-180" : ""}`} /></button>
            {showCalm ? <div id="mensaje-calma-content" className="animate-unlock mt-6 rounded-2xl border border-pink/20 bg-pink/5 p-5 text-left sm:p-7"><p className="text-base leading-8 text-foreground/90 sm:text-lg sm:leading-9">{calm}</p><p className="mt-5 text-right font-script text-2xl text-pink">Respira, mi amor. 💗</p></div> : null}
          </div>
        </div>
      </section> : null}

      {calmUnlocked && !futureUnlocked ? <HouseGame onComplete={() => setFutureUnlocked(true)} /> : null}
      {futureUnlocked ? <section id="lo-que-quiero-construir" aria-labelledby="quiero-construir-title" className="scroll-mt-8 px-5 pt-16 pb-28 sm:pt-24 sm:pb-36 animate-unlock">
        <div className="mx-auto max-w-3xl"><div className="mb-7 text-center"><p className="font-script text-2xl text-pink">Un sueño que quiero cuidar</p><h2 id="quiero-construir-title" className="mt-1 font-display text-3xl font-semibold sm:text-4xl">Lo que quiero construir contigo</h2></div>
          <article className="glass shadow-glow relative overflow-hidden rounded-3xl border border-pink/20 p-6 text-center sm:p-10"><div className="pointer-events-none absolute -top-8 -right-5 text-7xl opacity-10" aria-hidden="true">♡</div><div className="mb-5 flex justify-center gap-3 text-pink" aria-hidden="true"><Flower2 className="size-6" /><Heart className="size-7 fill-pink/20" /><Sparkles className="size-6" /></div><p className="text-left text-base leading-8 text-foreground/90 sm:text-lg sm:leading-9">{future}</p><div className="mt-8 flex items-center justify-center gap-2 font-script text-2xl text-pink"><Heart className="size-5 fill-pink/30" />Con todo mi amor<Heart className="size-5 fill-pink/30" /></div></article>
        </div>
      </section> : null}
    </div>
  );
}
