import { useEffect, useState } from "react";
import { Heart, Sparkles, Star, RefreshCw, CheckCircle2 } from "lucide-react";

import { Timeline } from "./Timeline";
import { MessagesSection } from "./MessagesSection";
import { MomentsSection } from "./MomentsSection";
import { Gallery } from "./Gallery";
import { LoveLetter } from "./LoveLetter";
import { MusicPlayer } from "./MusicPlayer";
import { DistanceSection } from "./DistanceSection";
import { Finale } from "./Finale";
import { WishesSection } from "./WishesSection";
import { SectionNav } from "./SectionNav";

const GAME_INFO = [
  { title: "Una lluvia de corazones", note: "Toca cinco corazones para seguir nuestro camino.", kind: "hearts" },
  { title: "Encuentra las parejas", note: "Une los tres pares de símbolos que se esconden aquí.", kind: "memory" },
  { title: "Adivina la palabra", note: "Es algo que quisiera darte cuando estemos cerquita.", kind: "word" },
  { title: "Ordena las letras", note: "Pon las letras en orden y descubre una palabra muy nuestra.", kind: "letters" },
  { title: "Encuentra la estrellita", note: "Entre tantos corazones hay una estrellita escondida.", kind: "spot" },
  { title: "¿Te acuerdas de mis palabras?", note: "Elige la frase que sí te he escrito.", kind: "quiz" },
  { title: "Sigue el caminito", note: "Toca los números en orden: del uno al cuatro.", kind: "sequence" },
  { title: "Completa este deseo", note: "A tu lado, cualquier lugar se siente como…", kind: "wish" },
] as const;

function MiniGame({ index, onComplete }: { index: number; onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [guess, setGuess] = useState("");
  const [letters, setLetters] = useState("");
  const [sequence, setSequence] = useState(0);
  const [done, setDone] = useState(false);
  const info = GAME_INFO[index];

  function finish() {
    if (done) return;
    setDone(true);
  }

  function pickMemory(id: number, pair: string) {
    if (matched.includes(pair) || selected.includes(id)) return;
    const next = selected.length === 2 ? [id] : [...selected, id];
    setSelected(next);
    if (next.length === 2) {
      const first = next[0]!;
      const firstPair = ["heart", "moon", "flower"][Math.floor(first / 2)];
      if (firstPair === pair) {
        const updated = [...matched, pair];
        setMatched(updated);
        if (updated.length === 3) finish();
      }
    }
  }

  const memoryCards = [
    { emoji: "💗", pair: "heart" }, { emoji: "🌙", pair: "moon" },
    { emoji: "🌷", pair: "flower" }, { emoji: "💞", pair: "heart" },
    { emoji: "✨", pair: "moon" }, { emoji: "🌸", pair: "flower" },
  ];

  return (
    <section aria-label={`Juego romántico ${index + 1}`} className="journey-game mx-auto my-10 max-w-2xl px-5">
      <div className="glass shadow-soft rounded-3xl p-5 text-center sm:p-8">
        <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-pink/10 text-pink">
          <Sparkles className="size-6" />
        </div>
        <p className="font-script text-xl text-pink">Antes de descubrir lo que sigue…</p>
        <h2 className="mt-1 font-display text-3xl font-semibold">{info.title}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">{info.note}</p>

        {index === 0 ? (
          <div className="mt-6">
            <div className="mb-4 flex justify-center gap-2" aria-label={`${count} de 5 corazones`}>
              {Array.from({ length: 5 }, (_, i) => <Heart key={i} className={`size-6 ${i < count ? "fill-pink text-pink" : "text-muted-foreground/30"}`} />)}
            </div>
            <div className="grid grid-cols-5 gap-2">
              {Array.from({ length: 5 }, (_, i) => (
                <button key={i} type="button" disabled={i < count || done} onClick={() => { const n = count + 1; setCount(n); if (n === 5) finish(); }} className="flex aspect-square items-center justify-center rounded-2xl border border-pink/20 bg-pink/5 text-3xl transition hover:scale-105 active:scale-90 disabled:opacity-40">💗</button>
              ))}
            </div>
          </div>
        ) : null}

        {index === 1 ? (
          <div className="mx-auto mt-6 grid max-w-sm grid-cols-3 gap-3">
            {memoryCards.map((card, i) => (
              <button key={i} type="button" disabled={matched.includes(card.pair) || done} onClick={() => pickMemory(i, card.pair)} className="flex aspect-square items-center justify-center rounded-2xl border border-pink/20 bg-pink/5 text-3xl transition hover:bg-pink/10 active:scale-95">
                {matched.includes(card.pair) || selected.includes(i) ? card.emoji : "❔"}
              </button>
            ))}
          </div>
        ) : null}

        {index === 2 ? (
          <div className="mx-auto mt-6 max-w-sm">
            <div className="rounded-2xl bg-pink/5 p-4 text-4xl">🤗</div>
            <label className="mt-4 block text-left text-sm font-medium" htmlFor="love-word">Escribe tu respuesta</label>
            <input id="love-word" value={guess} onChange={e => setGuess(e.target.value)} placeholder="Tiene seis letras…" className="mt-2 min-h-12 w-full rounded-xl border border-pink/25 bg-background/70 px-4 text-center text-lg tracking-widest outline-none focus:border-pink" />
            <button type="button" onClick={() => { if (guess.trim().toLocaleLowerCase("es") === "abrazo") finish(); }} className="bg-love mt-3 min-h-11 rounded-full px-6 font-semibold text-primary-foreground">Comprobar</button>
          </div>
        ) : null}

        {index === 3 ? (
          <div className="mt-6">
            <p className="mb-4 font-display text-3xl tracking-[0.35em] text-pink">{letters || " _ _ _ _ "}</p>
            <div className="flex justify-center gap-3">
              {["M", "R", "A", "O"].map((letter, i) => <button key={i} type="button" disabled={letters.includes(letter) || done} onClick={() => { const next = letters + letter; setLetters(next); if (next.length === 4 && next === "AMOR") finish(); }} className="size-12 rounded-xl border border-pink/25 bg-pink/10 text-xl font-bold disabled:opacity-30">{letter}</button>)}
            </div>
            <button type="button" onClick={() => setLetters("")} className="mt-3 inline-flex items-center gap-1 text-xs text-muted-foreground"><RefreshCw className="size-3" /> Reiniciar letras</button>
          </div>
        ) : null}

        {index === 4 ? (
          <div className="mx-auto mt-6 grid max-w-xs grid-cols-3 gap-2">
            {Array.from({ length: 9 }, (_, i) => <button key={i} type="button" onClick={() => i === 4 && finish()} disabled={done} aria-label={i === 4 ? "Estrellita" : "Corazón"} className="aspect-square rounded-2xl border border-pink/20 bg-pink/5 text-3xl transition hover:scale-105 active:scale-90">{i === 4 ? "⭐" : "💗"}</button>)}
          </div>
        ) : null}

        {index === 5 ? (
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left">
            {["Te extraño tantito.", "Mañana te compro la luna.", "Eres mi casualidad favorita."].map((phrase, i) => <button key={phrase} type="button" onClick={() => i === 0 && finish()} className="rounded-xl border border-pink/20 bg-pink/5 px-4 py-3 text-sm transition hover:bg-pink/10">{phrase}</button>)}
          </div>
        ) : null}

        {index === 6 ? (
          <div className="mx-auto mt-6 grid max-w-xs grid-cols-4 gap-2">
            {[3, 1, 4, 2].map((n) => <button key={n} type="button" onClick={() => { if (n === sequence + 1) { const next = sequence + 1; setSequence(next); if (next === 4) finish(); } else setSequence(0); }} className="aspect-square rounded-xl border border-pink/20 bg-pink/5 text-xl font-semibold transition active:scale-90">{n}</button>)}
          </div>
        ) : null}

        {index === 7 ? (
          <div className="mx-auto mt-6 grid max-w-sm gap-2">
            {["Hogar 🏡", "Invierno ❄️", "Silencio 🌙"].map((choice, i) => <button key={choice} type="button" onClick={() => i === 0 && finish()} className="rounded-xl border border-pink/20 bg-pink/5 px-4 py-3 font-medium transition hover:bg-pink/10">{choice}</button>)}
          </div>
        ) : null}

        {done ? (
          <div role="status" className="mt-6 rounded-2xl border border-pink/30 bg-pink/10 p-4 animate-unlock">
            <p className="flex items-center justify-center gap-2 font-display text-xl font-semibold text-pink"><CheckCircle2 className="size-5" /> ¡Lo lograste, mi amor!</p>
            <p className="mt-1 text-sm text-muted-foreground">Una parte más de nuestra historia está lista para ti.</p>
            <button type="button" onClick={onComplete} className="bg-love mt-4 min-h-12 rounded-full px-7 font-semibold text-primary-foreground">Descubrir lo que sigue 💗</button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function Journey() {
  const [stage, setStage] = useState(0);
  const unlocked = ["historia", ...(stage >= 1 ? ["mensajes"] : []), ...(stage >= 2 ? ["momentos"] : []), ...(stage >= 3 ? ["recuerdos"] : []), ...(stage >= 4 ? ["carta"] : []), ...(stage >= 5 ? ["musica"] : []), ...(stage >= 6 ? ["distancia"] : []), ...(stage >= 7 ? ["final"] : []), ...(stage >= 8 ? ["deseos"] : [])];

  useEffect(() => {
    if (stage === 0) return;
    const ids = ["mensajes", "momentos", "recuerdos", "carta", "musica", "distancia", "final", "deseos"];
    document.getElementById(ids[stage - 1]!)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [stage]);

  return (
    <>
      <Timeline />
      {stage >= 1 ? <div className="animate-unlock"><MessagesSection /></div> : null}
      {stage === 0 ? <MiniGame key={0} index={0} onComplete={() => setStage(1)} /> : null}
      {stage >= 2 ? <div className="animate-unlock"><MomentsSection /></div> : null}
      {stage === 1 ? <MiniGame key={1} index={1} onComplete={() => setStage(2)} /> : null}
      {stage >= 3 ? <div className="animate-unlock"><Gallery /></div> : null}
      {stage === 2 ? <MiniGame key={2} index={2} onComplete={() => setStage(3)} /> : null}
      {stage >= 4 ? <div className="animate-unlock"><LoveLetter /></div> : null}
      {stage === 3 ? <MiniGame key={3} index={3} onComplete={() => setStage(4)} /> : null}
      {stage >= 5 ? <div className="animate-unlock"><MusicPlayer /></div> : null}
      {stage === 4 ? <MiniGame key={4} index={4} onComplete={() => setStage(5)} /> : null}
      {stage >= 6 ? <div className="animate-unlock"><DistanceSection /></div> : null}
      {stage === 5 ? <MiniGame key={5} index={5} onComplete={() => setStage(6)} /> : null}
      {stage >= 7 ? <div className="animate-unlock"><Finale /></div> : null}
      {stage === 6 ? <MiniGame key={6} index={6} onComplete={() => setStage(7)} /> : null}
      {stage >= 8 ? <div className="animate-unlock"><WishesSection /></div> : null}
      {stage === 7 ? <MiniGame key={7} index={7} onComplete={() => setStage(8)} /> : null}
      <SectionNav unlocked={unlocked} />
    </>
  );
}
