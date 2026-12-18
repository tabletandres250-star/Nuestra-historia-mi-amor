import { Heart, MessageCircleHeart } from "lucide-react";

import { Reveal, SectionHeading } from "./Reveal";

/**
 * This section intentionally does not invent chat statistics.
 * It can be completed once the original WhatsApp .txt export is available.
 */
export function MessagesSection() {
  return (
    <section id="mensajes" aria-labelledby="mensajes-titulo" className="scroll-mt-8 px-5 py-20 sm:py-28">
      <SectionHeading eyebrow="Palabras que se quedan" title="Lo que hemos dicho" id="mensajes-titulo">
        Cada mensaje guarda un pedacito de nosotros.
      </SectionHeading>
      <Reveal className="mx-auto max-w-2xl">
        <div className="glass shadow-soft rounded-3xl p-7 text-center sm:p-9">
          <div aria-hidden="true" className="bg-love shadow-glow mx-auto mb-5 flex size-16 items-center justify-center rounded-full">
            <MessageCircleHeart className="size-8 text-primary-foreground" />
          </div>
          <p className="font-display text-2xl font-semibold">Quiero guardar nuestras palabras reales</p>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Aquí irán los contadores de «te amo», «te quiero» y otras palabras,
            junto con sus frases bonitas, apodos y momentos importantes.
            Prefiero revisar el archivo original de WhatsApp antes de poner
            números o atribuirte una frase que quizá no escribiste.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-pink/30 bg-pink/10 px-4 py-2 text-xs text-pink">
            <Heart className="size-3.5 fill-current" />
            Esperando el chat exportado para completar esta sección
          </div>
        </div>
      </Reveal>
    </section>
  );
}
