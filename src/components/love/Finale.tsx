import { Sparkles } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";

import { wishes } from "@/content/story";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

const SPARKS = Array.from({ length: 18 }, (_, i) => ({
  angle: i * 20,
  distance: 90 + (i % 3) * 45,
  wait: (i % 4) * 0.07,
}));

/** Time left until midnight on January 1, 2027, in the viewer's own time zone. */
export function timeUntil2027(now: Date) {
  const left = Math.max(0, new Date(2027, 0, 1).getTime() - now.getTime());
  const seconds = Math.floor(left / 1000);
  return {
    arrived: left === 0,
    days: Math.floor(seconds / 86_400),
    hours: Math.floor((seconds % 86_400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
}

export function Finale() {
  const [left, setLeft] = useState<ReturnType<typeof timeUntil2027> | null>(null);
  const [turned, setTurned] = useState(false);
  const [burst, setBurst] = useState(0);

  useEffect(() => {
    const tick = () => setLeft(timeUntil2027(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const arrived = left?.arrived ?? false;
  useEffect(() => {
    if (arrived) setTurned(true);
  }, [arrived]);

  const units = left
    ? ([
        ["días", left.days],
        ["horas", left.hours],
        ["min", left.minutes],
        ["seg", left.seconds],
      ] as const)
    : [];

  return (
    <section
      id="final"
      aria-labelledby="final-titulo"
      className="relative scroll-mt-8 overflow-hidden px-5 pt-20 pb-36 text-center sm:pt-28"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 size-[80vmin] -translate-1/2 rounded-full bg-violet/20 blur-3xl"
      />
      <Reveal className="relative mx-auto max-w-xl">
        <p className="font-script text-2xl text-pink">Y ahora</p>
        <h2 id="final-titulo" className="mt-1 font-display text-4xl font-semibold sm:text-5xl">
          Un año nuevo, contigo
        </h2>

        <div className="relative mx-auto mt-10 w-fit">
          <p
            aria-label={turned ? "2027" : "2026"}
            className="text-love flex font-display text-[5.5rem] leading-none font-semibold tabular-nums sm:text-[9rem]"
          >
            <span aria-hidden="true">202</span>
            <span aria-hidden="true" className="inline-block h-[1em] overflow-hidden">
              <span
                className={cn(
                  "flex flex-col transition-transform duration-1000 ease-[cubic-bezier(0.3,1.4,0.5,1)] motion-reduce:transition-none",
                  turned && "-translate-y-1/2",
                )}
              >
                <span className="text-love h-[1em]">6</span>
                <span className="text-love h-[1em]">7</span>
              </span>
            </span>
          </p>
          <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2">
            {SPARKS.map((s, i) => (
              <span
                key={`${burst}-${i}`}
                data-on={burst > 0}
                style={{ "--a": `${s.angle}deg`, "--d": `${s.distance}px`, "--w": `${s.wait}s` } as CSSProperties}
                className={cn(
                  "spark absolute -top-1 -left-1 size-2 rounded-full",
                  i % 3 === 0 ? "bg-pink" : i % 3 === 1 ? "bg-primary" : "bg-violet",
                )}
              />
            ))}
          </span>
        </div>

        <p role="status" className="mt-4 min-h-7 font-script text-2xl text-pink">
          {turned ? "Feliz 2027, mi amor" : ""}
        </p>

        <button
          type="button"
          onClick={() => {
            setTurned((v) => (arrived ? true : !v));
            if (!turned || arrived) setBurst((n) => n + 1);
          }}
          className="bg-love shadow-glow mt-4 inline-flex min-h-13 cursor-pointer items-center gap-2 rounded-full px-7 text-base font-semibold text-primary-foreground transition-transform active:scale-95"
        >
          <Sparkles className="size-5" aria-hidden="true" />
          {arrived ? "Celebrar otra vez" : turned ? "Volver a 2026" : "Dar el paso a 2027"}
        </button>

        <div className="glass mt-10 rounded-3xl p-5">
          {left === null ? (
            <p className="text-base text-muted-foreground">Contando el tiempo…</p>
          ) : arrived ? (
            <p className="font-display text-2xl">Ya es 2027. Gracias por estar aquí.</p>
          ) : (
            <>
              <p className="text-sm text-muted-foreground">Falta para la medianoche del 1 de enero de 2027</p>
              <dl className="mt-3 grid grid-cols-4 gap-2" aria-label="Cuenta regresiva">
                {units.map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-secondary/70 py-3">
                    <dd className="font-display text-3xl font-semibold tabular-nums sm:text-4xl">{value}</dd>
                    <dt className="text-xs text-muted-foreground">{label}</dt>
                  </div>
                ))}
              </dl>
            </>
          )}
        </div>

        <h3 className="mt-12 font-display text-2xl font-semibold">Mis deseos para 2027</h3>
        <p className="mt-1 text-sm text-muted-foreground">Son deseos, no condiciones.</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {wishes.map((wish) => (
            <li key={wish} className="glass rounded-2xl px-4 py-3 font-display text-xl">
              {wish}
            </li>
          ))}
        </ul>

        <p className="mt-14 font-script text-3xl text-pink">Gracias por leer hasta aquí</p>
        <p className="mt-2 text-xs tracking-[0.3em] text-muted-foreground uppercase">Hecho con cariño · 2026</p>
      </Reveal>
    </section>
  );
}