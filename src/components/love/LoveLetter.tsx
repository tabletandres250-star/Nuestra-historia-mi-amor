import { Heart } from "lucide-react";
import { useState } from "react";

import { letter } from "@/content/story";
import { cn } from "@/lib/utils";

import { Reveal, SectionHeading } from "./Reveal";

export function LoveLetter() {
  const [open, setOpen] = useState(false);

  return (
    <section id="carta" aria-labelledby="carta-titulo" className="scroll-mt-8 px-5 py-20 sm:py-28">
      <SectionHeading eyebrow="Escrita con calma" title="Una carta para ti" id="carta-titulo">
        Ábrela cuando quieras. No hay prisa.
      </SectionHeading>

      <Reveal className="flex flex-col items-center">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="carta-texto"
          onClick={() => setOpen((v) => !v)}
          className="group relative mt-28 block h-48 w-72 cursor-pointer rounded-xl [perspective:900px] sm:h-60 sm:w-96"
        >
          <span aria-hidden="true" className="shadow-soft absolute inset-0 rounded-xl bg-wine" />
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-x-5 bottom-3 z-10 flex h-[86%] flex-col gap-2 rounded-md bg-paper p-4 transition-transform delay-300 duration-700",
              open && "-translate-y-[42%]",
            )}
          >
            <span className="font-script text-xl text-paper-foreground">{letter.opening}</span>
            <span className="h-1 w-11/12 rounded bg-paper-foreground/20" />
            <span className="h-1 w-9/12 rounded bg-paper-foreground/20" />
            <span className="h-1 w-10/12 rounded bg-paper-foreground/20" />
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 z-20 rounded-xl bg-linear-to-t from-secondary to-wine [clip-path:polygon(0_0,50%_56%,100%_0,100%_100%,0_100%)]"
          />
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-x-0 top-0 h-[60%] origin-top rounded-t-xl bg-linear-to-b from-primary to-secondary transition-transform duration-700 [clip-path:polygon(0_0,100%_0,50%_100%)]",
              open ? "z-0 [transform:rotateX(180deg)]" : "z-30",
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              "bg-love shadow-glow absolute top-[52%] left-1/2 z-40 flex size-12 -translate-1/2 items-center justify-center rounded-full text-primary-foreground transition-[opacity,transform] duration-500 group-hover:scale-110",
              open ? "scale-50 opacity-0" : "animate-heartbeat",
            )}
          >
            <Heart className="size-5 fill-current" />
          </span>
          <span className="sr-only">{open ? "Cerrar la carta" : "Abrir la carta"}</span>
        </button>
        <p aria-hidden="true" className="mt-5 text-base text-muted-foreground">
          {open ? "Toca el sobre para guardarla" : "Toca el sobre para abrirla"}
        </p>

        <div
          id="carta-texto"
          inert={!open}
          className={cn(
            "grid w-full max-w-xl transition-[grid-template-rows,opacity] duration-700 ease-out",
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden">
            <article className="shadow-soft mt-8 rounded-2xl bg-paper px-6 py-8 text-paper-foreground sm:px-10 sm:py-12">
              <p className="font-script text-4xl">{letter.opening}</p>
              <div className="mt-5 space-y-4 font-display text-xl leading-relaxed sm:text-2xl">
                {letter.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                <p className="font-semibold italic">{letter.closing}</p>
              </div>
              <p className="mt-8 text-right font-script text-2xl">{letter.signature}</p>
            </article>
          </div>
        </div>
      </Reveal>
    </section>
  );
}