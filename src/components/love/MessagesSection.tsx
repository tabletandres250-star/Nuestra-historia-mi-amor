import { CalendarDays, Heart, MessageCircle, Quote, Sparkles } from "lucide-react";

import { Reveal, SectionHeading } from "./Reveal";

// Estos tres contadores se conservan exactamente como estaban.
const stats = [
  { value: "7", label: "«te amo»" },
  { value: "10", label: "«te quiero»" },
  { value: "3", label: "«te adoro»" },
];

const quotes = [
  {
    text: "Buenos días, mi bonita. Espero que hayas descansado muy bien y que hoy tengas un día precioso, que te pasen cosas lindas, que sonrías mucho y que todo te salga de maravilla. Quiero que comiences tu día sabiendo lo mucho que te quiero y lo importante que eres para mí. Hoy me desperté y me pareció extraño no verte en la llamada, porque como ya sabes, tenemos esa costumbre tan bonita de quedarnos dormidos juntos y que, al despertar, lo primero que haga sea verte ahí, aunque sea a través de una pantalla. Me acostumbré a despertar y encontrar tu carita, a saber que estás ahí, y hoy sentí raro no verte. Creo que anoche, como se fue la luz, también se pudo haber ido la señal y por eso se cortó la llamada. No sé si fue eso, pero supongo que pudo pasar. Quería preguntarte si todo está bien, bonita, si pudiste descansar y si estás bien. No te preocupes, no te lo pregunto como un reclamo, simplemente me hizo falta despertar y encontrarte en nuestra llamadita, como siempre. Son esas pequeñas costumbres que, aunque parezcan sencillas, significan muchísimo para mí. Te extrañé, mi vida. Extrañé verte, escucharte y tener ese pedacito de ti acompañándome al despertar. Ojalá hubiera podido abrir los ojitos y encontrarte ahí, como tantas otras mañanas. Pero bueno, espero que hayas tenido una noche tranquila y que hayas descansado muchísimo. Quiero que sepas que te amo, que te quiero y que te adoro con todo mi corazón. Me encanta compartir esos pequeños momentos contigo, incluso cuando no estamos hablando y simplemente estamos acompañándonos. Para mí, eso también es una manera muy bonita de estar cerquita de ti. Cuídate mucho hoy, mi niña. No olvides comer bien, tomar agüita, descansar cuando lo necesites y tratarte con mucho cariño. Deseo de corazón que tengas un día tranquilo, bonito y lleno de motivos para sonreír. Y recuerda que aquí hay alguien que te piensa, que te extraña, que se alegra de saber de ti y que te quiere muchísimo. Te mando muchos besitos y un abrazo enorme, de esos que quisiera darte en persona y no tener que conformarme solamente con imaginarlo. Espero saber de ti cuando puedas. Te amo muchísimo, mi bonita. Que tengas un hermoso día.",
    author: "Tú",
    date: "12 de diciembre de 2026",
  },
  {
    text: "Buenas noches, preciosa. Espero que tengas una noche bonita y tranquila, que descanses mucho y que mañana despiertes con esa sonrisa tan linda que tienes. No quería dejar pasar la noche sin desearte dulces sueños y recordarte lo hermosa, chula y especial que eres. Cuídate mucho, guapa. Que descanses.",
    author: "Tú",
    date: "13 de diciembre de 2026",
  },
  {
    text: "Isa, gracias por responderme y por ser sincera conmigo. No quiero que te sientas culpable por lo que estoy sintiendo, tampoco quiero que pienses que tienes que estar bien por mí o darme algo que ahora mismo no puedes ofrecerme.",
    author: "Tú",
    date: "13 de diciembre de 2026",
  },
  {
    text: "Ay, Isa, mi bonita. No sabes cuánto valoro tus palabras y lo bonito que ha sido compartir tantos momentos contigo. Tú también has llegado a mi vida de una manera muy especial y créeme que guardo cada llamada, cada conversación y cada momento con muchísimo cariño. No quiero que pienses que por todo lo que hemos hablado voy a dejar de tenerte cariño o que voy a desaparecer de tu vida. No se trata de eso. Yo también te extraño y voy a extrañar muchísimo esos momentos nuestros. Solamente quiero que estés bien, que encuentres esa tranquilidad que tanto necesitas y que puedas ir resolviendo todo lo que llevas dentro, sin sentirte presionada. No tienes que agradecerme por darte paz, porque cada momento que compartí contigo también nació de mi corazón. Te quiero muchísimo, Isa, y espero que nunca dudes de lo especial que eres para mí.",
    author: "Tú",
    date: "13 de diciembre de 2026",
  },
  {
    text: "Isa, ¿quieres saber qué espacio ocupas en mi vida? Sinceramente, ocupas un lugar enorme. No eres simplemente alguien con quien hablo, alguien con quien paso el rato o una persona más que llegó a mi vida. Eres alguien de quien me enamoré, alguien que me gusta muchísimo y por quien siento algo que nunca he considerado un juego.",
    author: "Tú",
    date: "13 de diciembre de 2026",
  },
  {
    text: "Te extraño tantito.",
    author: "Tú",
    date: "14 de diciembre de 2026",
  },
  {
    text: "Yo también te quiero 🫶🏻",
    author: "Tú",
    date: "15 de diciembre de 2026",
  },
  {
    text: "Tranquila no pasa nada tú sabes que yo te quiero te amo y te adoro 🫶🏻",
    author: "Tú",
    date: "15 de diciembre de 2026",
  },
  {
    text: "Piensa bien qué es lo que quieres hacer qué es lo que dice tu corazón y hazlo recuerda cualquiera que sea la decisión que tome Yo siempre voy a estar aquí para ti",
    author: "Tú",
    date: "16 de diciembre de 2026",
  },
];

const moments = [
  {
    date: "12 DIC",
    title: "Un buenos días que llevaba el corazón entero",
    text: "“Buenos días, mi bonita. Espero que hayas descansado muy bien y que hoy tengas un día precioso, que te pasen cosas lindas, que sonrías mucho y que todo te salga de maravilla.”",
  },
  {
    date: "13 DIC",
    title: "Dulces sueños, preciosa",
    text: "“Buenas noches, preciosa. Espero que tengas una noche bonita y tranquila, que descanses mucho y que mañana despiertes con esa sonrisa tan linda que tienes. No quería dejar pasar la noche sin desearte dulces sueños.”",
  },
  {
    date: "13 DIC",
    title: "Un lugar enorme en tu vida",
    text: "“Sinceramente, ocupas un lugar enorme. Eres alguien de quien me enamoré, alguien que me gusta muchísimo y por quien siento algo que nunca he considerado un juego.”",
  },
  {
    date: "14 DIC",
    title: "La extrañabas",
    text: "“Te extraño tantito.”",
  },
  {
    date: "15 DIC",
    title: "Se lo dijiste sin rodeos",
    text: "“Tranquila no pasa nada tú sabes que yo te quiero te amo y te adoro 🫶🏻”",
  },
  {
    date: "16 DIC",
    title: "Estar ahí, respetando su decisión",
    text: "“Piensa bien qué es lo que quieres hacer qué es lo que dice tu corazón y hazlo recuerda cualquiera que sea la decisión que tome Yo siempre voy a estar aquí para ti.”",
  },
];

export function MessagesSection() {
  return (
    <section id="mensajes" aria-labelledby="mensajes-titulo" className="scroll-mt-8 px-5 py-20 sm:py-28">
      <SectionHeading eyebrow="Palabras que se quedan" title="Lo que le has dicho" id="mensajes-titulo">
        Tus palabras para ella, escogidas de los mensajes que compartiste. Aquí solo aparecen frases escritas por ti.
      </SectionHeading>

      <Reveal className="mx-auto max-w-4xl">
        <div className="glass shadow-soft rounded-3xl p-5 sm:p-8">
          <div className="mb-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <MessageCircle className="size-4 text-pink" />
            <span>1.443 mensajes · del 11 al 18 de diciembre de 2026</span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {stats.map((item) => (
              <div key={item.label} className="rounded-2xl border border-pink/20 bg-pink/5 px-3 py-4 text-center">
                <p className="font-display text-3xl font-semibold text-pink sm:text-4xl">{item.value}</p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{item.label}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
            Estos tres contadores se mantienen tal como estaban en la versión anterior. Las citas de abajo son únicamente mensajes tuyos.
          </p>
        </div>
      </Reveal>

      <div className="mx-auto mt-8 grid max-w-4xl gap-4">
        {quotes.map((quote, index) => (
          <Reveal key={quote.date + index} delay={index * 35}>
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
            <h3 className="font-display text-2xl font-semibold">Momentos que tú le dedicaste</h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {moments.map((moment) => (
              <article key={moment.date + moment.title} className="rounded-2xl border border-pink/20 bg-background/30 p-4">
                <p className="text-xs font-semibold tracking-widest text-pink">{moment.date} · 2026</p>
                <h4 className="mt-1 font-semibold">{moment.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{moment.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
            <Sparkles className="size-3.5 text-pink" />
            Selección de mensajes escritos por ti en el archivo exportado.
            <Heart className="size-3.5 fill-current text-pink" />
          </p>
        </div>
      </Reveal>
    </section>
  );
}
