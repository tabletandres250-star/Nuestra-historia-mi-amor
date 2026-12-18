import { Heart } from "lucide-react";
import { wishes } from "@/content/story";
import { Reveal, SectionHeading } from "./Reveal";

export function WishesSection() {
  return (
    <section id="deseos" aria-labelledby="deseos-titulo" className="scroll-mt-8 px-5 py-20 sm:py-28">
      <SectionHeading eyebrow="Lo que deseo de corazón" title="Mis deseos para ti" id="deseos-titulo">
        No son promesas ni condiciones. Son cositas bonitas que deseo para ti y para nosotros.
      </SectionHeading>
      <Reveal className="mx-auto max-w-3xl">
        <ul className="grid gap-3 sm:grid-cols-2">
          {wishes.map(wish => <li key={wish} className="glass flex items-start gap-3 rounded-2xl px-4 py-4 font-display text-xl"><Heart className="mt-1 size-5 shrink-0 fill-pink/30 text-pink" />{wish}</li>)}
        </ul>
      </Reveal>
    </section>
  );
}
