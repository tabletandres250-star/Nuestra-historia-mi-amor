import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import { site } from "@/content/story";
import { cn } from "@/lib/utils";

/** A date gate that keeps the original animated welcome screen. */
export function Welcome({ opened, onOpen }: { opened: boolean; onOpen: () => void }) {
  const [gone, setGone] = useState(false);
  const [date, setDate] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!opened) return;
    const id = window.setTimeout(() => setGone(true), 900);
    return () => window.clearTimeout(id);
  }, [opened]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const digits = date.replace(/\D/g, "");
    if (digits === "010526") {
      setError("");
      onOpen();
      return;
    }
    setError("Esa no es nuestra fecha especial. Inténtalo otra vez, mi amor. ❤️");
  };

  if (gone) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bienvenida-titulo"
      aria-hidden={opened}
      className={cn(
        "fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-background px-6 text-center transition-[opacity,transform] duration-700",
        opened && "pointer-events-none scale-110 opacity-0",
      )}
      style={{ background: "var(--gradient-night)" }}
    >
      <p className="font-script text-3xl text-pink">{site.greeting}</p>
      <h1 id="bienvenida-titulo" className="max-w-sm font-display text-4xl font-semibold text-balance">
        Tengo algo pequeño para ti
      </h1>
      <p className="max-w-xs text-sm leading-6 text-muted-foreground">
        Para abrir este pedacito de nuestra historia, escribe la fecha que siempre tendrá un lugar especial.
      </p>

      <form onSubmit={handleSubmit} className="flex w-full max-w-xs flex-col items-center gap-4">
        <label htmlFor="our-special-date" className="sr-only">Nuestra fecha especial</label>
        <input
          id="our-special-date"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={date}
          onChange={(event) => {
            setDate(event.target.value);
            if (error) setError("");
          }}
          placeholder="DD / MM / AA"
          aria-invalid={Boolean(error)}
          aria-describedby="date-error"
          className="min-h-14 w-full rounded-2xl border border-pink/30 bg-background/70 px-4 text-center font-display text-2xl tracking-[0.18em] text-foreground shadow-soft outline-none transition placeholder:text-muted-foreground/60 focus:border-pink focus:ring-2 focus:ring-pink/20"
        />
        <button
          type="submit"
          disabled={opened}
          className="group relative flex min-h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-love px-6 text-base font-semibold text-primary-foreground shadow-glow transition-transform active:scale-95 disabled:cursor-default"
        >
          <span aria-hidden="true" className="animate-halo absolute inset-1 rounded-full border border-pink/70" />
          <span className="animate-heartbeat"><Heart className="size-5 fill-current" aria-hidden="true" /></span>
          Abrir mi regalo
        </button>
        <p id="date-error" role="alert" className="min-h-6 text-sm text-pink">{error}</p>
      </form>

      <p className="absolute bottom-8 text-xs tracking-[0.3em] text-muted-foreground uppercase">
        Año Nuevo · 2026 → 2027
      </p>
    </div>
  );
}
