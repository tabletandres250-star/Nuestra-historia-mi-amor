import { useEffect, useState } from "react";
import { Sparkles, RefreshCw, CheckCircle2 } from "lucide-react";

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
  { title: "Adivina mis palabras", note: "¿Cuál de estas frases sí te escribí, mi amor?", kind: "phrase" },
  { title: "Un ramo para ti", note: "Toca tres florecitas para preparar un pequeño ramo lleno de cariño.", kind: "flowers" },
  { title: "Un recuerdo pieza por pieza", note: "Intercambia las piezas hasta completar una de tus fotografías.", kind: "photo" },
  { title: "Nuestra canción", note: "Elige la canción que forma parte de nuestra historia.", kind: "song" },
  { title: "¿Dónde te llevo siempre?", note: "Elige el lugar donde guardo todo el cariño que siento por ti.", kind: "message" },
  { title: "Parejas que se encuentran", note: "Encuentra las cuatro parejas: corazón, luna, flor y estrella.", kind: "pairs" },
] as const;

const memoryCards = [
  { emoji: "💗", pair: "heart" },
  { emoji: "🌙", pair: "moon" },
  { emoji: "🌷", pair: "flower" },
  { emoji: "⭐", pair: "star" },
  { emoji: "🌟", pair: "star" },
  { emoji: "🌸", pair: "flower" },
  { emoji: "💞", pair: "heart" },
  { emoji: "🌛", pair: "moon" },
];

function MiniGame({ index, onComplete }: { index: number; onComplete: () => void }) {
  const [done, setDone] = useState(false);
  const [photoTiles, setPhotoTiles] = useState([2, 0, 3, 1]);
  const [photoSelected, setPhotoSelected] = useState<number | null>(null);
  const [flowerCount, setFlowerCount] = useState(0);
  const [matched, setMatched] = useState<string[]>([]);
  const [memorySelected, setMemorySelected] = useState<number[]>([]);
  const [choiceMessage, setChoiceMessage] = useState("");

  function finish() {
    if (!done) setDone(true);
  }

  function answer(correct: boolean, message: string) {
    setChoiceMessage(correct ? "¡Esa era! 💗" : message);
    if (correct) finish();
  }

  function swapPhotoTile(position: number) {
    if (photoSelected === null) {
      setPhotoSelected(position);
      return;
    }
    if (photoSelected === position) {
      setPhotoSelected(null);
      return;
    }
    const next = [...photoTiles];
    [next[photoSelected], next[position]] = [next[position]!, next[photoSelected]!];
    setPhotoTiles(next);
    setPhotoSelected(null);
    if (next.every((tile, i) => tile === i)) finish();
  }

  function pickPair(id: number) {
    if (done || matched.includes(memoryCards[id]!.pair) || memorySelected.includes(id)) return;
    if (memorySelected.length === 0) {
      setMemorySelected([id]);
      return;
    }
    const first = memorySelected[0]!;
    const pair = memoryCards[id]!.pair;
    if (memoryCards[first]!.pair === pair) {
      const next = [...matched, pair];
      setMatched(next);
      setMemorySelected([]);
      if (next.length === 4) finish();
    } else {
      setMemorySelected([id]);
    }
  }

  const info = GAME_INFO[index]!;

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
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left">
            {[
              "Mañana te compro la luna.",
              "Yo siempre voy a estar aquí para ti.",
              "Eres mi casualidad favorita.",
            ].map((phrase, i) => (
              <button key={phrase} type="button" disabled={done} onClick={() => answer(i === 1, "Pista: es la frase en la que te prometo acompañarte, sin presionarte.")} className="rounded-xl border border-pink/20 bg-pink/5 px-4 py-3 text-sm transition hover:bg-pink/10">
                {phrase}
              </button>
            ))}
            {choiceMessage && !done ? <p role="status" className="text-sm text-pink">{choiceMessage}</p> : null}
          </div>
        ) : null}

        {index === 1 ? (
          <div className="mx-auto mt-6 max-w-md">
            <p className="mb-3 text-sm text-muted-foreground">Prepara tu ramito tocando las florecitas. ¡No hay respuestas incorrectas!</p>
            <div className="flex justify-center gap-3">
              {["🌷", "🌸", "🌼"].map((flower, i) => (
                <button key={i} type="button" disabled={done || flowerCount >= 3} onClick={() => { const next = flowerCount + 1; setFlowerCount(next); if (next === 3) finish(); }} className="flex size-16 items-center justify-center rounded-2xl border border-pink/20 bg-pink/5 text-4xl transition hover:scale-110 active:scale-95 disabled:opacity-50" aria-label="Añadir una flor">{flower}</button>
              ))}
            </div>
            <p className="mt-3 text-sm font-medium text-pink">{flowerCount} de 3 flores reunidas 🌷</p>
          </div>
        ) : null}

        {index === 2 ? (
          <div className="mx-auto mt-6 max-w-xs">
            <div className="mx-auto mb-3 aspect-square w-32 overflow-hidden rounded-2xl border-2 border-pink/30 shadow-soft">
              <img src="/photos/ella-vestido-burdeos.webp" alt="Vista de la fotografía para completar" className="h-full w-full object-cover" />
            </div>
            <p className="mb-3 text-xs text-muted-foreground">Toca dos piezas para intercambiarlas. La imagen se completa cuando todas estén en su lugar.</p>
            <div className="grid grid-cols-2 gap-1 overflow-hidden rounded-xl border-2 border-pink/30">
              {photoTiles.map((tile, position) => (
                <button key={position} type="button" disabled={done} onClick={() => swapPhotoTile(position)} aria-label={`Pieza ${position + 1}`} className={`aspect-square border-2 text-xs font-semibold transition ${photoSelected === position ? "border-pink bg-pink/20" : "border-transparent bg-pink/5"}`}>
                  <span className="block h-full w-full" style={{ backgroundImage: "url('/photos/ella-vestido-burdeos.webp')", backgroundSize: "200% 200%", backgroundPosition: [ "left top", "right top", "left bottom", "right bottom" ][tile] }} />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => { setPhotoTiles([2, 0, 3, 1]); setPhotoSelected(null); }} className="mt-3 inline-flex items-center gap-1 text-xs text-muted-foreground"><RefreshCw className="size-3" /> Reiniciar rompecabezas</button>
          </div>
        ) : null}

        {index === 3 ? (
          <div className="mx-auto mt-6 grid max-w-md gap-2">
            {["A dónde vamos — Morat", "Cómo te atreves — Morat", "Besos en guerra — Morat"].map((song, i) => (
              <button key={song} type="button" disabled={done} onClick={() => answer(i === 2, "Pista: es la canción que tanto te gusta.")} className="rounded-xl border border-pink/20 bg-pink/5 px-4 py-3 font-medium hover:bg-pink/10">{song}</button>
            ))}
            {choiceMessage && !done ? <p role="status" className="text-sm text-pink">{choiceMessage}</p> : null}
          </div>
        ) : null}

        {index === 4 ? (
          <div className="mx-auto mt-6 grid max-w-md gap-2">
            {["En mi corazón 💗", "En mi bolsillo", "En mis zapatos"].map((choice, i) => (
              <button key={choice} type="button" disabled={done} onClick={() => answer(i === 0, "Pista: es un lugar muy especial donde guardo todo lo que siento por ti.")} className="rounded-xl border border-pink/20 bg-pink/5 px-4 py-3 font-medium hover:bg-pink/10">{choice}</button>
            ))}
            {choiceMessage && !done ? <p role="status" className="text-sm text-pink">{choiceMessage}</p> : null}
          </div>
        ) : null}

        {index === 5 ? (
          <div className="mx-auto mt-6 grid max-w-sm grid-cols-4 gap-2 sm:gap-3">
            {memoryCards.map((card, i) => (
              <button key={i} type="button" disabled={matched.includes(card.pair) || done} onClick={() => pickPair(i)} aria-label={`Carta ${i + 1}`} className="flex aspect-square items-center justify-center rounded-2xl border border-pink/20 bg-pink/5 text-3xl transition hover:bg-pink/10 active:scale-95">
                {matched.includes(card.pair) || memorySelected.includes(i) ? card.emoji : "❔"}
              </button>
            ))}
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
  const unlocked = ["historia", ...(stage >= 1 ? ["mensajes"] : []), ...(stage >= 2 ? ["momentos"] : []), ...(stage >= 3 ? ["recuerdos"] : []), ...(stage >= 4 ? ["carta"] : []), ...(stage >= 5 ? ["musica"] : []), ...(stage >= 8 ? ["distancia", "final", "deseos"] : [])];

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
      {stage >= 8 ? <div className="animate-unlock"><DistanceSection /></div> : null}
      {stage === 5 ? <MiniGame key={5} index={5} onComplete={() => setStage(8)} /> : null}
      {stage >= 8 ? <div className="animate-unlock"><Finale /></div> : null}
      
      {stage >= 8 ? <div className="animate-unlock"><WishesSection /></div> : null}
      
      <SectionNav unlocked={unlocked} />
    </>
  );
}
