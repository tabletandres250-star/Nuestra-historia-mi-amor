import { CalendarDays, Heart, MessageCircle, Quote, Sparkles } from "lucide-react";

import { Reveal, SectionHeading } from "./Reveal";

const stats = [
  { value: "7", label: "«te amo»" },
  { value: "10", label: "«te quiero»" },
  { value: "3", label: "«te adoro»" },
  { value: "7", label: "«te extraño»" },
  { value: "12", label: "«mi amor»" },
  { value: "8", label: "«mi vida»" },
  { value: "8", label: "«mi bonito»" },
  { value: "3", label: "«mi bonita»" },
];

const quotes = [
  {
    text: "Quiero que comiences tu día sabiendo lo mucho que te quiero y lo importante que eres para mí.",
    author: "Tú",
    date: "12 de diciembre de 2026",
  },
  {
    text: "Muchas gracias por darme tanta paz y tranquilidad en cada llamada… nunca olvides lo importante que eres para mí.",
    author: "Ella",
    date: "13 de diciembre de 2026",
  },
  {
    text: "Aunque no me sienta bien y tenga un enrredo de cosas, tu siempre estarás en mi corazón.",
    author: "Ella",
    date: "15 de diciembre de 2026",
  },
  {
    text: "Mi bonito, muchas gracias por quedarte anoche y no dejarme sólita.",
    author: "Ella",
    date: "16 de diciembre de 2026",
  },
  {
    text: "Otra mañana sin verte mi bonito te extrañe, te extraño te quiero, te adoro Y TE AMO..",
    author: "Ella",
    date: "18 de diciembre de 2026",
  },
];

const moments = [
  {
    date: "12 DIC",
    title: "Despertar acompañados",
    text: "En el chat recuerdan la costumbre de quedarse dormidos en llamada y despertar encontrándose al otro lado de la pantalla.",
  },
  {
    date: "13 DIC",
    title: "Palabras que dieron calma",
    text: "Ella agradece la paz y tranquilidad que siente en sus llamadas y dice que guarda esos momentos en su corazón.",
  },
  {
    date: "15 DIC",
    title: "Un lugar en el corazón",
    text: "Entre mensajes de cariño, ella escribe que, aunque esté pasando por un enredo de cosas, él seguirá en su corazón.",
  },
  {
    date: "16 DIC",
    title: "Quedarse cuando hacía falta",
    text: "Ella agradece que él se quedara acompañándola la noche anterior y no la dejara solita.",
  },
  {
    date: "18 DIC",
    title: "Un buenos días lleno de cariño",
    text: "Ella le pregunta cómo amaneció, cómo durmió y cómo se siente; también le recuerda comer y tomar agua.",
  },
];

export function MessagesSection() {
  return (
    <section id="mensajes" aria-labelledby="mensajes-titulo" className="scroll-mt-8 px-5 py-20 sm:py-28">
      <SectionHeading eyebrow="Palabras que se quedan" title="Lo que hemos dicho" id="mensajes-titulo">
        Un pedacito de las palabras y los momentos que aparecen en nuestro chat.
      </SectionHeading>

      <Reveal className="mx-auto max-w-4xl">
        <div className="glass shadow-soft rounded-3xl p-5 sm:p-8">
          <div className="mb-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <MessageCircle className="size-4 text-pink" />
            <span>1.443 mensajes · del 11 al 18 de diciembre de 2026</span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((item) => (
              <div key={item.label} className="rounded-2xl border border-pink/20 bg-pink/5 px-3 py-4 text-center">
                <p className="font-display text-3xl font-semibold text-pink sm:text-4xl">{item.value}</p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{item.label}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
            Apariciones de estas expresiones en el archivo exportado. El registro disponible cubre esas fechas y no representa necesariamente todas las conversaciones que han tenido.
          </p>
        </div>
      </Reveal>

      <div className="mx-auto mt-8 grid max-w-4xl gap-4 md:grid-cols-2">
        {quotes.map((quote, index) => (
          <Reveal key={quote.date + quote.author} delay={index * 45}>
            <blockquote className="glass shadow-soft h-full rounded-2xl p-5 sm:p-6">
              <Quote className="mb-3 size-5 text-pink" aria-hidden="true" />
              <p className="font-display text-lg leading-relaxed">“{quote.text}”</p>
              <footer className="mt-4 flex items-center justify-between gap-3 text-xs text-muted-foreground">
                <span className="font-medium text-pink">{quote.author}</span>
                <span>{quote.date}</span>
              </footer>
            </blockquote>
          </Reveal>
        ))}
      </div>

      <Reveal className="mx-auto mt-10 max-w-4xl">
        <div className="glass shadow-soft rounded-3xl p-5 sm:p-8">
          <div className="mb-5 flex items-center gap-2">
            <CalendarDays className="size-5 text-pink" />
            <h3 className="font-display text-2xl font-semibold">Pequeños momentos que quedaron</h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {moments.map((moment) => (
              <article key={moment.date} className="rounded-2xl border border-pink/20 bg-background/30 p-4">
                <p className="text-xs font-semibold tracking-widest text-pink">{moment.date} · 2026</p>
                <h4 className="mt-1 font-semibold">{moment.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{moment.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
            <Sparkles className="size-3.5 text-pink" />
            Frases y momentos seleccionados del archivo exportado de WhatsApp.
            <Heart className="size-3.5 fill-current text-pink" />
          </p>
        </div>
      </Reveal>
    </section>
  );
}
