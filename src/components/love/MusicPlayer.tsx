import { Music, ExternalLink, Heart, Headphones } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

const spotifyUrl = "https://open.spotify.com/track/1IEmfAd5nEyJ034WNiCz8u";
const youtubeUrl = "https://www.youtube.com/watch?v=TYrcdhots80";
const spotifyEmbed = "https://open.spotify.com/embed/track/1IEmfAd5nEyJ034WNiCz8u?utm_source=generator";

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
          <div className="mt-6 overflow-hidden rounded-2xl">
            <iframe
              title="Escuchar A Dónde Vamos de Morat en Spotify"
              src={spotifyEmbed}
              width="100%"
              height="152"
              style={{ border: 0, borderRadius: "16px" }}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <a
              href={spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-love px-5 py-3 text-sm font-semibold text-pink shadow-soft transition hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink"
            >
              <Headphones className="size-4" /> Escuchar en Spotify <ExternalLink className="size-3" />
            </a>
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-pink/30 bg-background/40 px-5 py-3 text-sm font-semibold transition hover:bg-love focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink"
            >
              <Music className="size-4" /> Video oficial <ExternalLink className="size-3" />
            </a>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Si quieres escucharla sin conexión, puedes descargarla desde Spotify Premium o Apple Music, según tu suscripción y disponibilidad. La canción se reproduce desde la plataforma oficial; no se almacena ni se descarga desde esta página.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
