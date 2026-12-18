import { CalendarHeart, Images, Mail, MapPin, MessageCircleHeart, Music, Sparkles, Heart } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const LINKS = [
  { id: "historia", label: "Nuestra línea del tiempo", icon: CalendarHeart },
  { id: "mensajes", label: "Lo que hemos dicho", icon: MessageCircleHeart },
  { id: "momentos", label: "Momentos que tú le dedicaste", icon: Heart },
  { id: "recuerdos", label: "Nuestros recuerdos", icon: Images },
  { id: "carta", label: "Una carta para ti", icon: Mail },
  { id: "musica", label: "Nuestra canción", icon: Music },
  { id: "distancia", label: "Nuestra distancia", icon: MapPin },
  { id: "final", label: "Un año nuevo, contigo", icon: Sparkles },
  { id: "deseos", label: "Mis deseos para ti", icon: Heart },
] as const;

export function SectionNav({ unlocked }: { unlocked: string[] }) {
  const [show, setShow] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);

  const unlockedKey = unlocked.join("|");

  useEffect(() => {
    const hero = document.getElementById("inicio");
    const sections = LINKS.filter((l) => unlocked.includes(l.id)).map((l) => document.getElementById(l.id)).filter((el) => el !== null);
    const heroWatcher = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry) setShow(entry.intersectionRatio < 0.35);
    }, { threshold: [0, 0.35, 1] });
    if (hero) heroWatcher.observe(hero);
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
  }, [unlockedKey]);

  return (
    <nav
      aria-label="Secciones"
      inert={!show}
      className={cn(
        "glass shadow-soft fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-40 flex max-w-[calc(100vw-1rem)] -translate-x-1/2 gap-1 overflow-x-auto rounded-full p-1.5 transition-[opacity,translate] duration-500 motion-reduce:transition-none",
        show ? "opacity-100" : "translate-y-6 opacity-0",
      )}
    >
      {LINKS.filter(({ id }) => unlocked.includes(id)).map(({ id, label, icon: Icon }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-label={label}
          title={label}
          aria-current={current === id ? "location" : undefined}
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground",
            current === id && "bg-love text-primary-foreground hover:text-primary-foreground",
          )}
        >
          <Icon className="size-5" aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
