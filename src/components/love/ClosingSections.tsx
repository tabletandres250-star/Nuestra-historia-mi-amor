import { useState } from "react";
import { Heart, Sparkles, Flower2, ChevronDown } from "lucide-react";

const plans = "No te prometo cosas imposibles ni te pongo fechas que no puedo cumplir. Pero sí te digo lo que quiero de verdad: quiero ir a verte en persona, quiero darte ese abrazo que llevamos tanto tiempo esperando, quiero sentarnos a hablar sin una pantalla en medio, quiero verte sonreír de cerca y no solo imaginarlo. Quiero compartir contigo un día entero, sin apuro, sin reloj, solo nosotros dos. No sé cuándo, pero sí sé que lo quiero contigo.";

const calm = "Si algún día te sientes confundida, si la cabeza te da vueltas o si de repente dudas de todo, quiero que sepas que no tienes que apurarte ni decidir nada hoy. No te voy a presionar ni te voy a pedir que me creas por lo que te digo, sino que me dejes demostrártelo con hechos, con calma y con respeto. Respira, mi amor. Yo voy a estar aquí, sin prisa, porque lo que siento por ti no es un juego ni algo pasajero. Tómate tu tiempo, que yo sé esperar.";

const future = "Algún día, si tú también lo quieres y cuando los dos estemos listos, me encantaría construir algo real contigo. Me gustaría imaginar un futuro donde seamos uno para el otro, donde podamos vivir juntos, formar una familia y hasta tener una hija, como tantas veces te lo he dicho. No te lo digo para presionarte ni para que me prometas nada hoy. Te lo digo porque quiero que sepas que mis intenciones son serias y que lo que siento por ti no es para un rato. Quiero que confíes en mí poquito a poco, a tu ritmo, y que sepas que contigo sí quiero algo de verdad.";

export function ClosingSections() {
  const [showCalm, setShowCalm] = useState(false);

  return (
    <div className="relative overflow-hidden">
      <section id="lo-que-quiero-hacer" aria-labelledby="quiero-hacer-title" className="scroll-mt-8 px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="mb-7 text-center">
            <p className="font-script text-2xl text-pink">Un día, cerquita de ti</p>
            <h2 id="quiero-hacer-title" className="mt-1 font-display text-3xl font-semibold sm:text-4xl">Lo que quiero hacer contigo</h2>
            <div className="mx-auto mt-4 flex items-center justify-center gap-2 text-pink" aria-hidden="true"><Heart className="size-4 fill-pink/20" /><span className="h-px w-12 bg-pink/30" /><Heart className="size-4 fill-pink/20" /></div>
          </div>
          <article className="glass shadow-soft rounded-3xl p-6 sm:p-9">
            <div className="mb-5 flex justify-center gap-3 text-2xl" aria-hidden="true"><span>🌷</span><span>💗</span><span>✨</span></div>
            <p className="text-base leading-8 text-foreground/90 sm:text-lg sm:leading-9">{plans}</p>
            <p className="mt-6 text-center font-script text-2xl text-pink">A tu lado, sin apuro. ❤️</p>
          </article>
        </div>
      </section>

      <section id="mensaje-calma" aria-labelledby="mensaje-calma-title" className="scroll-mt-8 px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="mb-7 text-center">
            <p className="font-script text-2xl text-pink">Cuando lo necesites</p>
            <h2 id="mensaje-calma-title" className="mt-1 font-display text-3xl font-semibold sm:text-4xl">Un mensaje para cuando tengas miedo o dudes</h2>
          </div>
          <div className="glass shadow-soft rounded-3xl p-6 text-center sm:p-9">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-pink/10 text-pink"><Heart className="size-7 fill-pink/20" /></div>
            <button type="button" aria-expanded={showCalm} aria-controls="mensaje-calma-content" onClick={() => setShowCalm(value => !value)} className="bg-love shadow-glow inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-primary-foreground transition-transform hover:scale-[1.02] active:scale-95">
              {showCalm ? "Guardar este mensaje" : "Toca aquí si necesitas calma"}
              <ChevronDown className={`size-4 transition-transform duration-300 ${showCalm ? "rotate-180" : ""}`} />
            </button>
            {showCalm ? <div id="mensaje-calma-content" className="animate-unlock mt-6 rounded-2xl border border-pink/20 bg-pink/5 p-5 text-left sm:p-7"><p className="text-base leading-8 text-foreground/90 sm:text-lg sm:leading-9">{calm}</p><p className="mt-5 text-right font-script text-2xl text-pink">Respira, mi amor. 💗</p></div> : null}
          </div>
        </div>
      </section>

      <section id="lo-que-quiero-construir" aria-labelledby="quiero-construir-title" className="scroll-mt-8 px-5 pt-16 pb-28 sm:pt-24 sm:pb-36">
        <div className="mx-auto max-w-3xl">
          <div className="mb-7 text-center">
            <p className="font-script text-2xl text-pink">Un sueño que quiero cuidar</p>
            <h2 id="quiero-construir-title" className="mt-1 font-display text-3xl font-semibold sm:text-4xl">Lo que quiero construir contigo</h2>
          </div>
          <article className="glass shadow-glow relative overflow-hidden rounded-3xl border border-pink/20 p-6 text-center sm:p-10">
            <div className="pointer-events-none absolute -top-8 -right-5 text-7xl opacity-10" aria-hidden="true">♡</div>
            <div className="mb-5 flex justify-center gap-3 text-pink" aria-hidden="true"><Flower2 className="size-6" /><Heart className="size-7 fill-pink/20" /><Sparkles className="size-6" /></div>
            <p className="text-left text-base leading-8 text-foreground/90 sm:text-lg sm:leading-9">{future}</p>
            <div className="mt-8 flex items-center justify-center gap-2 font-script text-2xl text-pink"><Heart className="size-5 fill-pink/30" />Con todo mi amor<Heart className="size-5 fill-pink/30" /></div>
          </article>
        </div>
      </section>
    </div>
  );
}
