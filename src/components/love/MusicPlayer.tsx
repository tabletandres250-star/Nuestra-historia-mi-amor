import { Music, ExternalLink, Heart, Headphones } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

const spotifyUrl = "https://open.spotify.com/track/6qrK2qVIGWwxcgCYUiaken";
const youtubeUrl = "https://www.youtube.com/watch?v=TYrcdhots80";
const youtubeEmbed = "https://www.youtube-nocookie.com/embed/TYrcdhots80?playsinline=1&rel=0";

export function MusicPlayer() {
  return (
    <section id="musica" aria-labelledby="musica-titulo" className="scroll-mt-8 px-5 py-20 sm:py-28">
      <SectionHeading eyebrow="Una canción para nosotros" title="Nuestra canción" id="musica-titulo">
        Porque hay canciones que parecen contar un pedacito de nuestra historia. ❤️
      </SectionHeading>
      <Reveal className="mx-auto max-w-xl">
        <div className="glass shadow-soft overflow-hidden rounded-3xl p-5 text-center sm:p-8">
          <div aria-hidden="true" className="bg-love shadow-glow mx-auto mb-5 flex size-20 items-center justify-center rounded-full">
            <Heart className="size-9 text-pink" strokeWidth={1.4} />
          </div>
          <p className="font-display text-2xl font-semibold">A Dónde Vamos</p>
          <p className="mt-1 text-sm text-muted-foreground">Morat · 3:23</p>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            Mi amor, elegí esta canción para acompañar nuestra historia. No importa cuánta distancia haya: me ilusiona pensar en todo lo bonito que todavía podemos vivir, siempre a nuestro ritmo y si los dos lo queremos.
          </p>
          <div className="mt-6 overflow-hidden rounded-2xl bg-black">
            <iframe
              title="Reproductor de A Dónde Vamos de Morat"
              src={youtubeEmbed}
              width="100%"
              height="220"
              style={{ border: 0, display: "block" }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              loading="lazy"
            />
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Toca reproducir para escuchar la canción aquí mismo, sin salir de nuestra página. 🎶</p>
          <a
            href={spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-love px-5 py-3 text-sm font-semibold text-pink shadow-soft transition hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink"
          >
            <Headphones className="size-4" /> Escuchar también en Spotify <ExternalLink className="size-3" />
          </a>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            La reproducción dentro de esta página utiliza el reproductor oficial de YouTube. Si el navegador o la conexión bloquea la reproducción integrada, puedes abrir la versión oficial desde Spotify.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
