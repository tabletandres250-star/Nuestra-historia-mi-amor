import { Music } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

export function MusicPlayer() {
  return (
    <section id="musica" aria-labelledby="musica-titulo" className="scroll-mt-8 px-5 py-20 sm:py-28">
      <SectionHeading eyebrow="Un espacio reservado para ti" title="Nuestra canción" id="musica-titulo">
        Hay una canción que quiero que elijas tú. Este espacio queda guardado para ponerla cuando quieras.
      </SectionHeading>
      <Reveal className="mx-auto max-w-xl">
        <div className="glass shadow-soft rounded-3xl p-8 text-center">
          <div aria-hidden="true" className="bg-love shadow-glow mx-auto mb-5 flex size-20 items-center justify-center rounded-full">
            <Music className="size-9 text-pink" strokeWidth={1.4} />
          </div>
          <p className="font-display text-2xl font-semibold">Aquí va nuestra canción 🎶</p>
          <p className="mt-2 text-sm text-muted-foreground">Este rinconcito está esperando la música que tú quieras dedicarme.</p>
          <div className="mt-6 flex aspect-video items-center justify-center rounded-2xl border border-dashed border-pink/40 bg-background/40">
            <div className="text-center text-muted-foreground">
              <Music className="mx-auto mb-2 size-8" />
              <span className="font-script text-2xl">Nuestra melodía</span>
              <p className="mt-1 text-xs">Espacio reservado para agregar música</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
