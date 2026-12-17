import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { Music, Upload } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

export function MusicPlayer() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");

  useEffect(() => () => {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
  }, [audioUrl]);

  const chooseTrack = () => inputRef.current?.click();
  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setAudioUrl((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return URL.createObjectURL(file);
    });
    setFileName(file.name);
  };

  return (
    <section id="musica" aria-labelledby="musica-titulo" className="scroll-mt-8 px-5 py-20 sm:py-28">
      <SectionHeading eyebrow="Un espacio reservado para ti" title="Nuestra canción" id="musica-titulo">
        Elige una canción desde tu teléfono y escúchala aquí. 🎶
      </SectionHeading>
      <Reveal className="mx-auto max-w-xl">
        <div className="glass shadow-soft rounded-3xl p-8 text-center">
          <div aria-hidden="true" className="bg-love shadow-glow mx-auto mb-5 flex size-20 items-center justify-center rounded-full">
            <Music className="size-9 text-pink" strokeWidth={1.4} />
          </div>
          <p className="font-display text-2xl font-semibold">Aquí va nuestra canción 🎶</p>
          <p className="mt-2 text-sm text-muted-foreground">Este rinconcito está esperando la música que tú quieras dedicarme.</p>
          <input ref={inputRef} type="file" accept="audio/*" className="sr-only" aria-label="Seleccionar archivo de música" onChange={handleFile} />
          <button type="button" onClick={chooseTrack} className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-love px-6 py-3 font-medium text-pink shadow-soft transition hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink">
            <Upload className="size-4" /> {audioUrl ? "Cambiar canción" : "Elegir música"}
          </button>
          {audioUrl ? (
            <div className="mt-5 rounded-2xl border border-pink/30 bg-background/40 p-4">
              <p className="mb-3 truncate text-sm text-muted-foreground" title={fileName}>{fileName}</p>
              <audio controls preload="metadata" src={audioUrl} className="w-full" />
            </div>
          ) : (
            <div className="mt-6 flex aspect-video items-center justify-center rounded-2xl border border-dashed border-pink/40 bg-background/40">
              <div className="text-center text-muted-foreground">
                <Music className="mx-auto mb-2 size-8" />
                <span className="font-script text-2xl">Nuestra melodía</span>
                <p className="mt-1 text-xs">Toca «Elegir música» para seleccionar un archivo de audio</p>
              </div>
            </div>
          )}
          <p className="mt-4 text-xs text-muted-foreground">La selección se reproduce en este dispositivo. Para que la canción también suene al abrir el enlace desde otro teléfono, habrá que añadir el archivo de audio al proyecto y publicarlo.</p>
        </div>
      </Reveal>
    </section>
  );
}
