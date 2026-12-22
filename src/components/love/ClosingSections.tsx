import { useState } from "react";
import { Heart, Sparkles, Flower2, ChevronDown, CheckCircle2 } from "lucide-react";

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

const mazeMap = [
  "#######",
  "#S#...#",
  "#.#.#.#",
  "#...#.#",
  "#.#...#",
  "##...E#",
  "#######",
];

function MazeGame({ onComplete }: { onComplete: () => void }) {
  const [position, setPosition] = useState({ row: 1, col: 1 });
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  function move(rowDelta: number, colDelta: number) {
    if (won) return;
    const row = position.row + rowDelta;
    const col = position.col + colDelta;
    if (row < 0 || row >= mazeMap.length || col < 0 || col >= mazeMap[0]!.length) return;
    if (mazeMap[row]![col] === "#") return;
    setPosition({ row, col });
    setMoves(value => value + 1);
    if (mazeMap[row]![col] === "E") {
      setWon(true);
      window.setTimeout(onComplete, 850);
    }
  }

  function moveTo(row: number, col: number) {
    const distance = Math.abs(row - position.row) + Math.abs(col - position.col);
    if (distance === 1) move(row - position.row, col - position.col);
  }

  return <div className="glass shadow-soft mx-auto my-10 max-w-2xl rounded-3xl p-5 text-center sm:p-8 animate-unlock">
    <div className="mb-3 text-3xl">🐱</div>
    <h3 className="font-display text-2xl font-semibold">Ayudemos al gatito a llegar</h3>
    <p className="mt-2 text-sm text-muted-foreground">Lleva al gatito hasta la salida</p>
    <p className="mt-2 text-xs text-muted-foreground">Usa las flechas para avanzar por los caminos. También puedes tocar una casilla vecina. ¡No atravieses las paredes!</p>
    <div className="mx-auto mt-5 grid w-full max-w-[21rem] grid-cols-7 gap-1 rounded-2xl border border-pink/20 bg-pink/5 p-2" role="group" aria-label="Laberinto del gatito">
      {mazeMap.map((line, row) => line.split("").map((cell, col) => {
        const isCat = position.row === row && position.col === col;
        const isExit = cell === "E";
        const wall = cell === "#";
        return <button key={`${row}-${col}`} type="button" disabled={wall || won} onClick={() => moveTo(row, col)} aria-label={isCat ? "Gatito" : isExit ? "Salida" : wall ? "Pared" : "Camino"} className={`flex aspect-square items-center justify-center rounded-md text-xl transition-all duration-200 sm:text-2xl ${wall ? "bg-rose-300/60" : "bg-background/80"} ${isExit ? "border-2 border-emerald-400 bg-emerald-100/70" : ""} ${isCat ? "scale-105 bg-pink/20 shadow-md ring-2 ring-pink/50" : ""}`}>
          {isCat ? "🐱" : isExit ? "🏁" : wall ? "" : ""}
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
    {won ? <p role="status" className="mt-4 animate-unlock font-semibold text-pink">¡El gatito encontró la salida! 🐱💗</p> : null}
  </div>;
}

const houseParts = [
  { id: "roof", label: "Techo", emoji: "🔺" },
  { id: "wall", label: "Pared", emoji: "🧱" },
  { id: "door", label: "Puerta", emoji: "🚪" },
  { id: "window", label: "Ventana", emoji: "🪟" },
];

function HouseGame({ onComplete }: { onComplete: () => void }) {
  const [placed, setPlaced] = useState<string[]>([]);
  const [dragging, setDragging] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [wrong, setWrong] = useState(false);
  const [busy, setBusy] = useState(false);

  function place(slot: string, part = dragging ?? selected) {
    if (!part || busy || placed.includes(slot)) return;
    if (part !== slot) {
      setWrong(true);
      setDragging(null);
      setSelected(null);
      window.setTimeout(() => setWrong(false), 850);
      return;
    }
    setBusy(true);
    setWrong(false);
    window.setTimeout(() => {
      const next = [...placed, slot];
      setPlaced(next);
      setDragging(null);
      setSelected(null);
      setBusy(false);
      if (next.length === houseParts.length) window.setTimeout(onComplete, 850);
    }, 520);
  }

  function pieceStyle(id: string) {
    const common = "flex items-center justify-center border-2 border-pink/40 bg-pink/10 text-pink shadow-sm transition-all duration-300";
    if (id === "roof") return common + " h-14 w-36 [clip-path:polygon(50%_0,100%_100%,0_100%)] pt-4 text-2xl";
    if (id === "wall") return common + " h-20 w-24 rounded-md text-2xl";
    if (id === "door") return common + " h-16 w-12 rounded-t-xl text-2xl";
    return common + " h-12 w-14 rounded-md text-2xl";
  }

  const isPlaced = (id: string) => placed.includes(id);
  const slotBase = "flex items-center justify-center border-2 border-dashed border-pink/35 bg-background/60 transition-all duration-300";
  return <div className="glass shadow-soft mx-auto my-10 max-w-2xl rounded-3xl p-5 text-center sm:p-8 animate-unlock">
    <div className="mb-3 text-3xl">🏡</div>
    <h3 className="font-display text-2xl font-semibold">Construyamos nuestro rinconcito</h3>
    <p className="mt-2 text-sm text-muted-foreground">Arma la casita con las piezas. Arrastra cada una hasta su silueta o, en el celular, toca la pieza y luego su espacio.</p>
    <div className="mx-auto mt-6 max-w-sm rounded-3xl border-2 border-pink/25 bg-sky-100/20 p-4">
      <div className="mx-auto flex h-16 items-end justify-center">
        <div onDragOver={event => event.preventDefault()} onDrop={event => { event.preventDefault(); place("roof", event.dataTransfer.getData("text/plain")); }} onClick={() => place("roof", selected)} className={`${slotBase} h-16 w-48 max-w-full rounded-t-[5rem] ${isPlaced("roof") ? "border-solid border-pink/50 bg-pink/15" : "hover:bg-pink/10"}`}>
          {isPlaced("roof") ? <span className="text-4xl">🔺</span> : <span className="text-xs text-muted-foreground">Silueta del techo</span>}
        </div>
      </div>
      <div className="mx-auto mt-1 grid h-40 w-56 max-w-full grid-cols-[1fr_1fr_1fr] grid-rows-2 gap-2 rounded-b-lg border-2 border-pink/20 bg-amber-100/20 p-2">
        <div onDragOver={event => event.preventDefault()} onDrop={event => { event.preventDefault(); place("wall", event.dataTransfer.getData("text/plain")); }} onClick={() => place("wall", selected)} className={`${slotBase} col-span-3 row-span-1 rounded-md ${isPlaced("wall") ? "border-solid bg-pink/10" : ""}`}>
          {isPlaced("wall") ? <span className="text-3xl">🧱</span> : <span className="text-xs text-muted-foreground">Pared</span>}
        </div>
        <div onDragOver={event => event.preventDefault()} onDrop={event => { event.preventDefault(); place("window", event.dataTransfer.getData("text/plain")); }} onClick={() => place("window", selected)} className={`${slotBase} rounded-md ${isPlaced("window") ? "border-solid bg-sky-200/30" : ""}`}>
          {isPlaced("window") ? <span className="text-2xl">🪟</span> : <span className="text-[10px] text-muted-foreground">Ventana</span>}
        </div>
        <div onDragOver={event => event.preventDefault()} onDrop={event => { event.preventDefault(); place("door", event.dataTransfer.getData("text/plain")); }} onClick={() => place("door", selected)} className={`${slotBase} col-span-2 rounded-t-xl ${isPlaced("door") ? "border-solid bg-amber-200/30" : ""}`}>
          {isPlaced("door") ? <span className="text-2xl">🚪</span> : <span className="text-xs text-muted-foreground">Puerta</span>}
        </div>
      </div>
    </div>
    <p className="mt-5 text-sm font-medium text-pink">Piezas para colocar</p>
    <div className="mx-auto mt-3 flex max-w-md flex-wrap items-end justify-center gap-3">
      {houseParts.map(part => <button key={part.id} type="button" draggable={!isPlaced(part.id) && !busy} disabled={isPlaced(part.id) || busy} onDragStart={event => { event.dataTransfer.setData("text/plain", part.id); event.dataTransfer.effectAllowed = "move"; setDragging(part.id); }} onDragEnd={() => setDragging(null)} onClick={() => setSelected(current => current === part.id ? null : part.id)} aria-pressed={selected === part.id} className={`flex min-h-24 min-w-24 flex-col items-center justify-center gap-1 rounded-2xl border p-2 transition-all duration-300 active:scale-95 ${selected === part.id || dragging === part.id ? "border-pink bg-pink/20 ring-2 ring-pink/30" : "border-pink/25 bg-pink/5 hover:bg-pink/10"} ${isPlaced(part.id) ? "opacity-30" : ""}`}>
        <span className={pieceStyle(part.id)}>{part.emoji}</span><span className="text-xs font-medium">{part.label}</span>
      </button>)}
    </div>
    <p className="mt-4 text-sm font-medium text-pink">{placed.length} de 4 piezas encajadas</p>
    {selected ? <p className="mt-1 text-xs text-muted-foreground">Seleccionaste: {houseParts.find(part => part.id === selected)?.label}. Ahora toca su silueta.</p> : null}
    {wrong ? <p role="status" className="mt-2 text-sm text-pink">Esa pieza tiene otra forma. ¡Busca su silueta correcta! 💗</p> : null}
    {placed.length === 4 ? <p className="mt-3 animate-unlock font-semibold text-pink">¡Nuestra casita está armada! 🏡💗</p> : null}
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
