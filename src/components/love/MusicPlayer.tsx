import { Music } from "lucide-react";

import { song } from "@/content/story";

import { Reveal, SectionHeading } from "./Reveal";

export function MusicPlayer() {
  return (
    <section id="musica" aria-labelledby="musica-titulo" className="scroll-mt-8 px-5 py-20 sm:py-28">
      <SectionHeading eyebrow="La canción que acompaña esta historia" title="Nuestra canción" id="musica-titulo">
        Elegí esta canción de Morat para acompañar este pequeño viaje desde el primer encuentro hasta todo lo que todavía nos queda por vivir.
      </SectionHeading>

      <Reveal className="mx-auto max-w-xl">
        <div className="glass shadow-soft rounded-3xl p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-4">
            <div aria-hidden="true" className="bg-love shadow-glow relative flex size-16 shrink-0 items-center justify-center rounded-full">
              <span className="absolute inset-2 rounded-full border border-primary-foreground/30" />
              <span className="flex size-8 items-center justify-center rounded-full bg-background text-pink">
                <Music className="size-4" />
              </span>
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-2xl font-semibold">{song.title}</p>
              <p className="truncate text-sm text-muted-foreground">{song.artist}</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-pink/25 bg-black">
            <iframe
              className="aspect-video w-full"
              src={`https://www.youtube-nocookie.com/embed/${song.youtubeId}?rel=0`}
              title="Morat - A Dónde Vamos (Video Oficial)"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Dale al play cuando quieras volver a recorrer nuestra historia.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
