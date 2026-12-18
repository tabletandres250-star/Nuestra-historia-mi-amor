import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { Journey } from "@/components/love/Journey";


import { Hero } from "@/components/love/Hero";





import { Welcome } from "@/components/love/Welcome";
import { cn } from "@/lib/utils";

const TITLE = "Nuestra historia, mi amor ❤️ — 2026 · 2027";
const DESCRIPTION =
  "Un regalo de Año Nuevo hecho para ti: nuestra historia desde Free Fire, TikTok y WhatsApp, una carta y un deseo para 2027.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [opened, setOpened] = useState(false);
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    if (opened) main.current?.focus({ preventScroll: true });
  }, [opened]);

  return (
    <>
      <Welcome opened={opened} onOpen={() => setOpened(true)} />
      <main
        ref={main}
        tabIndex={-1}
        inert={!opened}
        className={cn("outline-hidden", !opened && "h-svh overflow-hidden")}
      >
        <Hero />
        <Journey />
      </main>
    </>
  );
}
