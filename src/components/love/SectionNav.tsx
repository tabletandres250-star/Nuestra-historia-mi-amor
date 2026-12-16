import { CalendarHeart, Images, Mail, Music, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const LINKS = [
  { id: "historia", label: "Nuestra línea del tiempo", icon: CalendarHeart },
  { id: "recuerdos", label: "Nuestros recuerdos", icon: Images },
  { id: "carta", label: "Una carta para ti", icon: Mail },
  { id: "musica", label: "Nuestra canción", icon: Music },
  { id: "final", label: "Año nuevo", icon: Sparkles },
] as const;

/** A small thumb-reach bar that appears once the opening screen is scrolled away. */
export function SectionNav() {
  const [show, setShow] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter((el) => el !== null);
    const heroWatcher = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry) setShow(entry.intersectionRatio < 0.35);
    }, { threshold: [0, 0.35, 1] });
    if (hero) heroWatcher.observe(hero);
    // The section crossing the middle of the screen is the current one.
    const sectionWatcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const el of sections) sectionWatcher.observe(el);
    return () => {
      heroWatcher.disconnect();
      sectionWatcher.disconnect();
    };
  }, []);

  return (
    <nav
      aria-label="Secciones"
      inert={!show}
      className={cn(
        "glass shadow-soft fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-40 flex -translate-x-1/2 gap-1 rounded-full p-1.5 transition-[opacity,translate] duration-500 motion-reduce:transition-none",
        show ? "opacity-100" : "translate-y-6 opacity-0",
      )}
    >
      {LINKS.map(({ id, label, icon: Icon }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-label={label}
          aria-current={current === id ? "location" : undefined}
          className={cn(
            "flex size-12 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground",
            current === id && "bg-love text-primary-foreground hover:text-primary-foreground",
          )}
        >
          <Icon className="size-5" aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}