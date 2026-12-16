import { useEffect, useRef, type ReactNode } from "react";

/** Fades content in the first time it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.dataset["reveal"] = "pending";
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset["reveal"] = "shown";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-reveal="shown" className={className} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  id,
  children,
}: {
  eyebrow: string;
  title: string;
  id: string;
  children?: ReactNode;
}) {
  return (
    <Reveal className="mx-auto mb-10 max-w-xl text-center">
      <p className="font-script text-2xl text-pink">{eyebrow}</p>
      <h2 id={id} className="mt-1 font-display text-4xl font-semibold text-balance sm:text-5xl">
        {title}
      </h2>
      {children ? <p className="mt-4 text-base text-muted-foreground">{children}</p> : null}
    </Reveal>
  );
}