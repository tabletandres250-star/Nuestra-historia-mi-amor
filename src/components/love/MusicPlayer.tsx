import { Music, Upload } from "lucide-react";
import { useEffect, useState, type ChangeEvent } from "react";

import { Reveal, SectionHeading } from "./Reveal";

export function MusicPlayer() {
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  function handleSongChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setAudioUrl(URL.createObjectURL(file));
    setFileName(file.name);
  }

  return (
    <section id="musica" aria-labelledby="musica-titulo" className="scroll-mt-8 px-5 py-20 sm:py-28">
      <SectionHeading eyebrow="Un espacio reservado" title="Nuestra canción" id="musica-titulo">
        Aquí guardaremos esa canción que tú quieras dedicarle a nuestra historia. ❤️
      </SectionHeading>
      <Reveal className="mx-auto max-w-xl">
        <div className="glass shadow-soft overflow-hidden rounded-3xl p-6 text-center sm:p-9">
          <div aria-hidden="true" className="bg-love shadow-glow mx-auto mb-5 flex size-20 items-center justify-center rounded-full">
            <Music className="size-9 text-pink" strokeWidth={1.4} />
          </div>
          <p className="font-display text-2xl font-semibold">Un lugar para nuestra canción</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Todavía no hay ninguna canción puesta. Cuando tengas la tuya, puedes seleccionarla aquí.
          </p>

          <label
            htmlFor="personal-song"
            className="mt-6 inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-love px-6 py-3 text-sm font-semibold text-pink shadow-soft transition hover:scale-[1.02] focus-within:outline focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-pink"
          >
            <Upload className="size-4" />
            {audioUrl ? "Elegir otra canción" : "Añadir mi canción"}
          </label>
          <input
            id="personal-song"
            type="file"
            accept="audio/*"
            className="sr-only"
            onChange={handleSongChange}
            aria-label="Seleccionar un archivo de canción"
          />

          {audioUrl ? (
            <div className="mt-6">
              <p className="mb-2 truncate text-sm font-medium">{fileName}</p>
              <audio controls preload="metadata" src={audioUrl} className="w-full" />
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Esta selección se reproduce solo en este dispositivo. Para que también esté disponible cuando ella abra el enlace, habrá que añadir el archivo al proyecto y publicarlo.
              </p>
            </div>
          ) : (
            <p className="mt-5 text-xs text-muted-foreground">MP3, M4A, WAV u otro formato de audio compatible.</p>
          )}
        </div>
      </Reveal>
    </section>
  );
}
