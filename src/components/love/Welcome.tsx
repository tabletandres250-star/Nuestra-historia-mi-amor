import { Heart } from "lucide-react";
import { useEffect, useState } from "react";

import { site } from "@/content/story";
import { cn } from "@/lib/utils";

/** The first screen: one tap on the heart opens the gift. */
export function Welcome({ opened, onOpen }: { opened: boolean; onOpen: () => void }) {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!opened) return;
    const id = window.setTimeout(() => setGone(true), 900);
    return () => window.clearTimeout(id);
  }, [opened]);

  if (gone) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bienvenida-titulo"
      aria-hidden={opened}
      className={cn(
        "fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-background px-6 text-center transition-[opacity,transform] duration-700",
        opened && "pointer-events-none scale-110 opacity-0",
      )}
      style={{ background: "var(--gradient-night)" }}
    >
      <p className="font-script text-3xl text-pink">{site.greeting}</p>
      <h1 id="bienvenida-titulo" className="max-w-sm font-display text-4xl font-semibold text-balance">
        Tengo algo pequeño para ti
      </h1>

      <button
        type="button"
        onClick={onOpen}
        disabled={opened}
        className="group relative flex size-36 cursor-pointer items-center justify-center rounded-full"
      >
        <span aria-hidden="true" className="animate-halo absolute inset-4 rounded-full border border-primary" />
        <span
          aria-hidden="true"
          className="animate-halo absolute inset-4 rounded-full border border-violet [animation-delay:1.1s]"
        />
        <span className="animate-heartbeat bg-love shadow-glow flex size-24 items-center justify-center rounded-full text-primary-foreground transition-transform group-active:scale-90">
          <Heart className="size-11 fill-current" aria-hidden="true" />
        </span>
        <span className="sr-only">Abrir mi regalo</span>
      </button>

      <p className="text-base text-muted-foreground">Toca el corazón para abrir tu regalo</p>
      <p className="absolute bottom-8 text-xs tracking-[0.3em] text-muted-foreground uppercase">
        Año Nuevo · 2026 → 2027
      </p>
    </div>
  );
}