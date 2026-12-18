import { useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { photos } from "@/content/story";
import { cn } from "@/lib/utils";

import { PhotoFrame } from "./PhotoFrame";
import { Reveal, SectionHeading } from "./Reveal";

const TILTS = ["-rotate-2", "rotate-1", "rotate-2", "-rotate-1", "rotate-1", "-rotate-2"];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? undefined : photos[active];
  const hasRealPhotos = photos.some((p) => p.src);

  return (
    <section id="recuerdos" aria-labelledby="recuerdos-titulo" className="scroll-mt-8 px-5 py-20 sm:py-28">
      <SectionHeading eyebrow="Para mirar despacio" title="Recuerdos que nunca olvidaré" id="recuerdos-titulo">
        {hasRealPhotos
          ? "Toca una foto para verla más grande."
          : "Estos marcos numerados son espacios reservados: todavía no hay fotos nuestras aquí. Cada uno se cambia por una foto de verdad."}
      </SectionHeading>

      <ul className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
        {photos.map((photo, i) => (
          <li key={i}>
            <Reveal delay={(i % 3) * 80}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Ver ${photo.caption} en grande`}
                className={cn(
                  "shadow-soft block w-full cursor-pointer rounded-lg bg-paper p-2 pb-3 text-paper-foreground transition-transform duration-300 hover:scale-[1.03] hover:rotate-0 active:scale-95",
                  TILTS[i % TILTS.length],
                )}
              >
                <PhotoFrame photo={photo} decorative number={i + 1} className="aspect-[4/5] rounded-sm" />
                <span className="mt-2 block font-script text-xl">{photo.caption}</span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <Dialog open={current !== undefined} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-w-[min(92vw,28rem)] border-none bg-paper p-3 pb-5 text-paper-foreground [&>button]:top-5 [&>button]:right-5 [&>button]:rounded-full [&>button]:bg-paper [&>button]:p-2 [&>button]:text-paper-foreground [&>button]:opacity-100">
          {current ? (
            <>
              <PhotoFrame photo={current} number={(active ?? 0) + 1} className="aspect-[4/5] rounded-sm" />
              <DialogTitle className="text-center font-script text-3xl font-normal">{current.caption}</DialogTitle>
              <DialogDescription className="text-center text-sm text-paper-foreground/70">
                {current.src ? current.alt : "Espacio reservado. Aquí irá una foto nuestra de verdad."}
              </DialogDescription>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}