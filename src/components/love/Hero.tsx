import { ChevronDown } from "lucide-react";
import type { CSSProperties } from "react";

import { photos, site } from "@/content/story";

import { HeartGalaxy } from "./HeartGalaxy";
import { PhotoFrame } from "./PhotoFrame";

// Wide, tall paths keep the cards circling around the heart instead of covering it.
const ORBITS = [
  { rx: "min(41vw, 24rem)", ry: "min(17svh, 12rem)", dur: 26 },
  { rx: "min(36vw, 20rem)", ry: "min(20svh, 14rem)", dur: 31 },
  { rx: "min(43vw, 27rem)", ry: "min(18svh, 13rem)", dur: 36 },
  { rx: "min(38vw, 22rem)", ry: "min(21svh, 15rem)", dur: 29 },
];

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="titulo" className="relative flex min-h-[max(100svh,43rem)] flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-[35%] left-1/2 size-[70vmin] -translate-1/2 rounded-full bg-primary/25 blur-3xl"
      />
      <HeartGalaxy className="absolute inset-0 h-full w-full" />

      {/* Photo cards drifting around the heart */}
      <div aria-hidden="true" className="pointer-events-none absolute top-[35%] left-1/2">
        {ORBITS.map((orbit, i) => {
          const photo = photos[i % photos.length];
          if (!photo) return null;
          const turn = (i / ORBITS.length) * Math.PI * 2;
          const style = {
            "--rx": orbit.rx,
            "--ry": orbit.ry,
            "--dur": `${orbit.dur}s`,
            "--delay": `${(-(i / ORBITS.length) * orbit.dur * 2).toFixed(2)}s`,
            "--sx": `calc(${orbit.rx} * ${Math.cos(turn).toFixed(3)})`,
            "--sy": `calc(${orbit.ry} * ${Math.sin(turn).toFixed(3)})`,
          } as CSSProperties;
          return (
            <div key={i} style={style} className="orbit-x absolute top-0 left-0">
              <div className="orbit-y">
                <div className="shadow-soft w-14 -translate-1/2 rounded-md bg-paper p-1 pb-3 opacity-90 sm:w-20 sm:p-1.5 sm:pb-4">
                  <PhotoFrame photo={photo} compact decorative className="aspect-[4/5] rounded-sm" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-background via-background/70 to-transparent"
      />

      <div className="relative mt-auto px-4 pb-8 text-center sm:pb-14">
        <p className="font-script text-2xl text-pink sm:text-3xl">{site.greeting}</p>
        <h1
          id="titulo"
          className="mx-auto mt-2 max-w-2xl font-display text-[clamp(2.1rem,11vw,3rem)] leading-[1.05] font-semibold sm:text-7xl"
        >
          <span className="text-love">Nuestra historia,</span>
          <br />
          <span className="italic">mi amor</span> <span aria-hidden="true">❤️</span>
        </h1>
        <p className="mt-4 text-sm tracking-[0.45em] text-muted-foreground uppercase">{site.year}</p>
        <a
          href="#historia"
          className="glass mt-8 inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-base font-medium text-foreground transition-colors hover:bg-secondary"
        >
          Empezar
          <ChevronDown className="animate-floaty size-5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}