import { CalendarDays, Heart, Sparkles } from "lucide-react";
import { moments } from "./MessagesSection";
import { Reveal } from "./Reveal";

export function MomentsSection() {
  return (
    <section id="momentos" aria-labelledby="momentos-titulo" className="scroll-mt-8 px-5 py-20 sm:py-28">
      <Reveal className="mx-auto mb-10 max-w-xl text-center">
        <p className="font-script text-2xl text-pink">Pequeños pedacitos de cariño</p>
        <h2 id="momentos-titulo" className="mt-1 font-display text-4xl font-semibold sm:text-5xl">Momentos que no se olvidan</h2>
        <p className="mt-4 text-base text-muted-foreground">Palabras mías para ti, escritas con todo mi cariño.</p>
      </Reveal>
      <Reveal className="mx-auto max-w-4xl">
        <div className="glass shadow-soft rounded-3xl p-5 sm:p-8">
          <div className="mb-5 flex items-center gap-2"><CalendarDays className="size-5 text-pink" /><h3 className="font-display text-2xl font-semibold">Palabras para ti</h3></div>
          <div className="grid gap-4 sm:grid-cols-2">
            {moments.map(moment => (
              <article key={moment.date + moment.title} className="rounded-2xl border border-pink/20 bg-background/30 p-4">
                <p className="text-xs font-semibold tracking-widest text-pink">{moment.date} · 2026</p>
                <h4 className="mt-1 font-semibold">{moment.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{moment.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground"><Sparkles className="size-3.5 text-pink" /> Mis palabras, guardadas para ti con cariño. <Heart className="size-3.5 fill-current text-pink" /></p>
        </div>
      </Reveal>
    </section>
  );
}
