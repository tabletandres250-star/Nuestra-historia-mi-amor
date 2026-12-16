import { Music, Pause, Play, Upload } from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent } from "react";

import { song } from "@/content/story";
import { cn } from "@/lib/utils";

import { Reveal, SectionHeading } from "./Reveal";

function clock(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const [src, setSrc] = useState<string | null>(song.src);
  const [title, setTitle] = useState(song.title);
  const [artist, setArtist] = useState(song.artist);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const localUrl = useRef<string | null>(null);

  useEffect(
    () => () => {
      if (localUrl.current) URL.revokeObjectURL(localUrl.current);
    },
    [],
  );

  const toggle = () => {
    const el = audio.current;
    if (!el || !src) return;
    if (el.paused) void el.play().catch(() => setPlaying(false));
    else el.pause();
  };

  const pickFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (localUrl.current) URL.revokeObjectURL(localUrl.current);
    const url = URL.createObjectURL(file);
    localUrl.current = url;
    setSrc(url);
    setTitle(file.name.replace(/\.[^.]+$/, ""));
    setArtist("Desde este dispositivo");
    setTime(0);
    setDuration(0);
  };

  return (
    <section id="musica" aria-labelledby="musica-titulo" className="scroll-mt-8 px-5 py-20 sm:py-28">
      <SectionHeading eyebrow="Para escuchar mientras lees" title="Nuestra canción" id="musica-titulo" />

      <Reveal className="mx-auto max-w-md">
        <div className="glass shadow-soft rounded-3xl p-6">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5">
            <div
              aria-hidden="true"
              className={cn(
                "bg-love shadow-glow relative flex size-24 shrink-0 items-center justify-center rounded-full",
                playing && "animate-vinyl",
              )}
            >
              <span className="absolute inset-2 rounded-full border border-primary-foreground/30" />
              <span className="absolute inset-5 rounded-full border border-primary-foreground/20" />
              <span className="flex size-9 items-center justify-center rounded-full bg-background text-pink">
                <Music className="size-4" />
              </span>
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-2xl font-semibold">{title}</p>
              <p className="truncate text-sm text-muted-foreground">{artist}</p>
            </div>
          </div>

          <audio
            ref={audio}
            src={src ?? undefined}
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          />

          <div className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
            <button
              type="button"
              onClick={toggle}
              disabled={!src}
              aria-label={playing ? "Pausar la canción" : "Reproducir la canción"}
              className="bg-love flex size-14 shrink-0 cursor-pointer items-center justify-center rounded-full text-primary-foreground transition-transform active:scale-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {playing ? <Pause className="size-6 fill-current" /> : <Play className="size-6 fill-current" />}
            </button>
            <div>
              <input
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={Math.min(time, duration || 0)}
                disabled={!src || !duration}
                aria-label="Avance de la canción"
                aria-valuetext={`${clock(time)} de ${clock(duration)}`}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setTime(next);
                  if (audio.current) audio.current.currentTime = next;
                }}
                className="h-6 w-full cursor-pointer accent-primary disabled:cursor-not-allowed disabled:opacity-40"
              />
              <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
                <span>{clock(time)}</span>
                <span>{clock(duration)}</span>
              </div>
            </div>
          </div>

          <p role="status" className="mt-4 text-sm text-muted-foreground">
            {src ? "" : "Todavía no hay una canción puesta."}
          </p>

          <label className="mt-3 flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-pink/40 px-5 text-base font-medium transition-colors focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-ring hover:bg-secondary">
            <Upload className="size-4" aria-hidden="true" />
            Elegir una canción
            <input type="file" accept="audio/*" onChange={pickFile} className="sr-only" />
          </label>
        </div>

        {song.src ? null : (
          <div className="mt-6 rounded-2xl border border-dashed border-pink/40 p-5">
            <h3 className="font-display text-xl font-semibold">Cómo poner nuestra canción</h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-pink">
              <li>
                <strong className="text-foreground">Para probar ahora:</strong> toca «Elegir una canción»
                y selecciona un archivo de audio (MP3 o M4A). Sonará solo en este dispositivo y no se guarda.
              </li>
              <li>
                <strong className="text-foreground">Para dejarla puesta para siempre:</strong> en el chat de Lovable
                donde se creó esta página, adjunta el archivo de la canción y escribe «Usa esta canción en el
                reproductor», con su título y artista.
              </li>
              <li>Vuelve a publicar la página y comparte el enlace por WhatsApp.</li>
            </ol>
            <p className="mt-3 text-xs text-muted-foreground">
              Estas instrucciones desaparecen solas cuando la canción queda guardada.
            </p>
          </div>
        )}
      </Reveal>
    </section>
  );
}