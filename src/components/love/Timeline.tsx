import { Gamepad2, Heart, Info, MessageCircle, Smartphone, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

import { honestNote, storyStart, timeline } from "@/content/story";

import { Reveal, SectionHeading } from "./Reveal";

const ICONS = {
  game: Gamepad2,
  chat: MessageCircle,
  heart: Heart,
  phone: Smartphone,
  spark: Sparkles,
} as const;

/** Whole days from the start date to today, or null before it. */
export function daysSince(start: { year: number; month: number; day: number }, now: Date): number | null {
  const from = Date.UTC(start.year, start.month - 1, start.day);
  const to = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((to - from) / 86_400_000);
  return days >= 0 ? days : null;
}

export function Timeline() {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => setDays(daysSince(storyStart, new Date())), []);

  return (
    <section id="historia" aria-labelledby="historia-titulo" className="scroll-mt-8 px-5 py-20 sm:py-28">
      <SectionHeading eyebrow="Cómo lo recuerdo yo" title="Nuestra línea del tiempo" id="historia-titulo" />

      <ol className="relative mx-auto max-w-xl">
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-6 w-px bg-linear-to-b from-pink via-primary to-violet opacity-50"
        />
        {timeline.map((item, i) => {
          const Icon = ICONS[item.icon];
          return (
            <li key={item.title} className="relative pb-8 pl-16 last:pb-0">
              <Reveal delay={i * 60}>
                <span
                  aria-hidden="true"
                  className="bg-love shadow-glow absolute top-1 left-0 flex size-12 items-center justify-center rounded-full text-primary-foreground"
                >
                  <Icon className="size-5" />
                </span>
                <div className="glass rounded-2xl p-5">
                  <p className="text-sm font-medium tracking-wide text-pink">{item.when}</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-base text-muted-foreground">{item.text}</p>
                  {item.icon === "heart" && days !== null ? (
                    <p className="mt-3 inline-flex rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground">
                      {days === 0 ? "Hoy" : days === 1 ? "Hace 1 día" : `Hace ${days} días`}
                    </p>
                  ) : null}
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <Reveal className="mx-auto mt-10 max-w-xl">
        <aside
          aria-label="Nota sobre esta historia"
          className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-2xl border border-dashed border-pink/40 p-5"
        >
          <Info className="mt-0.5 size-5 shrink-0 text-pink" aria-hidden="true" />
          <div>
            <p className="font-display text-xl font-semibold">Una nota honesta</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{honestNote}</p>
          </div>
        </aside>
      </Reveal>
    </section>
  );
}