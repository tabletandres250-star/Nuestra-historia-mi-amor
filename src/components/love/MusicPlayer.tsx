import { Music, Play } from "lucide-react";
import { useState } from "react";

import { Reveal, SectionHeading } from "./Reveal";

const YOUTUBE_VIDEO_ID = "TYrcdhots80";

export function MusicPlayer() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="musica" aria-labelledby="musica-titulo" className="scroll-mt-8 px-5 py-20 sm:py-28">
      <SectionHeading eyebrow="Nuestra canción especial" title="Nuestra canción" id="musica-titulo">
        Una canción para acompañar nuestra historia. ❤️
      </SectionHeading>
      <Reveal className="mx-auto max-w-xl">
        <div className="glass shadow-soft overflow-hidden rounded-3xl p-6 text-center sm:p-9">
          <div aria-hidden="true" className="bg-love shadow-glow mx-auto mb-5 flex size-20 items-center justify-center rounded-full">
            <Music className="size-9 text-pink" strokeWidth={1.4} />
          </div>
          <p className="font-display text-2xl font-semibold">A Dónde Vamos</p>
          <p className="mt-2 text-sm font-medium text-muted-foreground">Morat · Video oficial</p>
          <div className="mt-6 overflow-hidden rounded-2xl border border-pink/20 bg-black shadow-soft">
            {playing ? (
              <div className="aspect-video w-full">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
                  title="Morat - A Dónde Vamos (Video Oficial)"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center gap-3 bg-gradient-to-br from-rose-950 via-stone-900 to-pink-950 px-5 text-white">
                <Music className="size-12 text-pink-200" strokeWidth={1.2} />
                <p className="font-display text-2xl">A Dónde Vamos</p>
                <p className="text-sm text-white/75">Morat</p>
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  className="mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-rose-900 shadow-lg transition hover:scale-[1.03] active:scale-95"
                >
                  <Play className="size-4 fill-current" />
                  Escuchar canción
                </button>
              </div>
            )}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Reproducción oficial de Morat en YouTube. Si el navegador no inicia el sonido automáticamente, pulsa reproducir dentro del video.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
