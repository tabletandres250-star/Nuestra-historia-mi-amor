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

function HeartsGame({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const total = 15;
  function tap() {
    if (count >= total) return;
    const next = count + 1;
    setCount(next);
    if (next === total) window.setTimeout(onComplete, 700);
  }
  return <div className="glass shadow-soft mx-auto my-10 max-w-2xl rounded-3xl p-5 text-center sm:p-8 animate-unlock">
    <div className="mb-3 text-3xl">💗</div><h3 className="font-display text-2xl font-semibold">Llenemos tu calma</h3>
    <p className="mt-2 text-sm text-muted-foreground">Toca los corazones hasta llenar la barra</p>
    <div className="mx-auto mt-6 h-4 max-w-md overflow-hidden rounded-full bg-pink/10"><div className="h-full rounded-full bg-pink transition-all duration-500 ease-out" style={{ width: `${count / total * 100}%` }} /></div>
    <p className="mt-2 text-sm font-medium text-pink">{Math.round(count / total * 100)}% de calma · {count} de {total}</p>
    <div className="mx-auto mt-5 grid max-w-sm grid-cols-3 gap-3 sm:grid-cols-5">{Array.from({ length: total }, (_, i) => <button key={i} type="button" disabled={i < count || count >= total} onClick={tap} aria-label={i < count ? "Corazón recogido" : "Tocar corazón"} className={`flex aspect-square items-center justify-center rounded-2xl border text-3xl transition-all duration-300 active:scale-75 ${i < count ? "scale-90 border-pink/20 bg-pink/10 opacity-45" : "border-pink/20 bg-pink/5 hover:scale-105 hover:bg-pink/10"}`} style={{ animation: "animate-unlock 450ms ease-out both", animationDelay: `${i * 65}ms` }}>{i < count ? "♡" : "💗"}</button>)}</div>
    {count === total ? <p className="mt-4 animate-unlock font-semibold text-pink">Tu calma está llena. Respira, mi amor. 💗</p> : null}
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
  const [selected, setSelected] = useState<string | null>(null);
  const [wrong, setWrong] = useState(false);
  const [busy, setBusy] = useState(false);
  function place(slot: string) {
    if (!selected || busy || placed.includes(slot)) return;
    if (selected !== slot) {
      setWrong(true);
      setSelected(null);
      window.setTimeout(() => setWrong(false), 850);
      return;
    }
    setBusy(true);
    window.setTimeout(() => {
      const next = [...placed, slot];
      setPlaced(next);
      setSelected(null);
      setBusy(false);
      if (next.length === houseParts.length) window.setTimeout(onComplete, 700);
    }, 500);
  }
  const placedPart = (id: string) => houseParts.find(part => part.id === id)!;
  return <div className="glass shadow-soft mx-auto my-10 max-w-2xl rounded-3xl p-5 text-center sm:p-8 animate-unlock">
    <div className="mb-3 text-3xl">🏡</div><h3 className="font-display text-2xl font-semibold">Construyamos nuestro rinconcito</h3>
    <p className="mt-2 text-sm text-muted-foreground">Arrastra o toca las piezas para armar la casita</p>
    <p className="mt-3 text-xs text-muted-foreground">Elige una pieza y después toca el espacio que tenga su misma forma.</p>
    <div className="mx-auto mt-5 max-w-sm rounded-3xl border-2 border-dashed border-pink/30 bg-pink/5 p-3">
      <button type="button" disabled={!selected || busy || placed.includes("roof")} onClick={() => place("roof")} className={`mx-auto flex h-16 w-44 max-w-full items-center justify-center rounded-t-[4rem] border-2 transition-all duration-300 ${placed.includes("roof") ? "border-pink/40 bg-pink/20 text-4xl" : selected === "roof" ? "border-pink bg-pink/15" : "border-dashed border-pink/25 bg-background/50"}`}>{placed.includes("roof") ? placedPart("roof").emoji : "△ Techo"}</button>
      <div className="mx-auto mt-1 grid min-h-36 max-w-[13rem] grid-cols-2 grid-rows-2 gap-2 rounded-b-xl border-2 border-pink/20 bg-background/50 p-2">
        <button type="button" disabled={!selected || busy || placed.includes("wall")} onClick={() => place("wall")} className={`row-span-2 flex items-center justify-center rounded-lg border-2 transition-all duration-300 ${placed.includes("wall") ? "border-pink/40 bg-pink/20 text-4xl" : selected === "wall" ? "border-pink bg-pink/15" : "border-dashed border-pink/25"}`}>{placed.includes("wall") ? "🧱" : "Pared"}</button>
        <button type="button" disabled={!selected || busy || placed.includes("window")} onClick={() => place("window")} className={`flex items-center justify-center rounded-lg border-2 transition-all duration-300 ${placed.includes("window") ? "border-pink/40 bg-pink/20 text-3xl" : selected === "window" ? "border-pink bg-pink/15" : "border-dashed border-pink/25"}`}>{placed.includes("window") ? "🪟" : "Ventana"}</button>
        <button type="button" disabled={!selected || busy || placed.includes("door")} onClick={() => place("door")} className={`flex items-center justify-center rounded-lg border-2 transition-all duration-300 ${placed.includes("door") ? "border-pink/40 bg-pink/20 text-3xl" : selected === "door" ? "border-pink bg-pink/15" : "border-dashed border-pink/25"}`}>{placed.includes("door") ? "🚪" : "Puerta"}</button>
      </div>
    </div>
    <div className="mx-auto mt-5 flex max-w-md flex-wrap justify-center gap-2">{[...houseParts].reverse().map(part => <button key={part.id} type="button" disabled={placed.includes(part.id) || busy} onClick={() => { setSelected(part.id); setWrong(false); }} className={`min-h-12 rounded-full border px-4 py-2 text-sm font-medium transition-all active:scale-95 ${selected === part.id ? "border-pink bg-pink/20 text-pink" : "border-pink/25 bg-pink/5 hover:bg-pink/10"} `}>{part.emoji} {part.label}</button>)}</div>
    <p className="mt-4 text-sm font-medium text-pink">{placed.length} de 4 piezas encajadas</p>
    {wrong ? <p role="status" className="mt-2 text-sm text-pink">¡Casi! Busca el espacio que tenga la misma forma. 💗</p> : null}
    {placed.length === 4 ? <p className="mt-3 animate-unlock font-semibold text-pink">¡Nuestro hogar está tomando forma! 🏡💗</p> : null}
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

      {plansUnlocked && !calmUnlocked ? <HeartsGame onComplete={() => setCalmUnlocked(true)} /> : null}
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
