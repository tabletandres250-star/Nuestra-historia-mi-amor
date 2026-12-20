import { ella1, ella2, ella3 } from "./photo-assets";

// The wording and memories below are based on what you told me.
export type Photo = { src?: string; alt: string; caption: string; };

export const site = { title: "Nuestra historia, mi amor", year: "2026 · 2027", greeting: "Para ti, mi amor" };
export const storyStart = { year: 2026, month: 5, day: 1 };

export const timeline = [
  { icon: "game", when: "Antes del 1 de mayo", title: "Todo empezó en Isla Social", text: "Una partida de Free Fire nos cruzó por primera vez. Te mandé solicitud, la aceptaste y, sin saberlo, empezó algo que con el tiempo se volvió muy especial." },
  { icon: "chat", when: "Al principio", title: "Entre partidas, idas y vueltas", text: "Al comienzo hablábamos poquito: un cómo estás, unas partidas y nada más. A veces te ibas por un tiempo y después volvíamos a coincidir. Todavía no había tanta confianza, pero seguíamos encontrándonos." },
  { icon: "heart", when: "1 de mayo de 2026", title: "La fecha en que comenzó nuestra historia", text: "Esta es la fecha que guardo como el comienzo de lo nuestro. Desde aquí cuento esta historia que, paso a paso, fue creciendo." },
  { icon: "chat", when: "Después", title: "TikTok: empezamos a conocernos", text: "Las conversaciones se hicieron más frecuentes y nació más confianza. Ya no era solo jugar: nos contábamos cosas, nos preguntábamos cómo estábamos y si habíamos comido. Empezamos a estar pendientes el uno del otro." },
  { icon: "phone", when: "Más adelante", title: "WhatsApp: llamadas que se sienten cerquita", text: "Después te pedí tu WhatsApp y seguimos construyendo esta conexión. Llegaron las llamadas, las conversaciones largas y hasta esas noches en las que nos quedábamos dormidos mientras seguíamos en llamada." },
  { icon: "spark", when: "2027", title: "Una nueva página para nosotros", text: "Todavía nos queda mucho por vivir. Aún no nos hemos visto en persona, pero eso no borra lo bonito que hemos construido ni lo que siento por ti. Si los dos queremos, que esta historia siga escribiéndose a nuestro ritmo." },
] as const;

export const photos: Photo[] = [
  { src: ella1, alt: "Su sonrisa durante una videollamada", caption: "Tu sonrisa es de mis cosas favoritas. ❤️" },
  { src: ella2, alt: "Ella frente al espejo", caption: "Qué bonita te ves, mi niña. 🥹" },
  { src: ella3, alt: "Un retrato suyo", caption: "Si pudiera, guardaría cada instante de ti. 💗" },
  { src: "/photos/ella-vestido-burdeos.webp", alt: "Ella frente al espejo con un vestido burdeos", caption: "Qué hermosa te ves, mi amor. Si pudiera, me quedaría mirándote así por siempre. ❤️" },
  { src: "/photos/ella-corona-flores.webp", alt: "Retrato de ella con una corona de flores rosas", caption: "No necesitas hacer nada para ser especial; tu sonrisa y tu forma de ser ya hacen que seas única para mí. 🌷" },
];

export const letter = {
  opening: "Mi bonita, mi amor, mi vida. ❤️",
  paragraphs: [
    "Quiero que leas esta carta con calma, porque hay muchas cosas que quiero decirte y que a veces no sé cómo explicarte. Cuando se trata de ti me cuesta encontrar una manera de explicar todo lo que pasa por mi corazón.",
    "Primero que nada, quiero que nunca dudes de lo especial que eres para mí. No eres simplemente alguien con quien hablo o con quien paso el rato. Eres alguien de quien me enamoré, alguien que me gusta muchísimo y por quien siento algo que jamás he considerado un juego. Ocupas un lugar enorme en mi vida.",
    "Mi bonita, si supieras lo mucho que me encanta verte, escuchar tu voz y encontrarme con esa carita tuya que tanto me gusta. Eres preciosa. Tienes algo que me encanta, algo que hace que pueda quedarme mirándote y olvidarme de todo lo demás. Esos ojitos tuyos que me matan y me enamoran. A veces con solo verte ya consigues cambiar mi ánimo.",
    "Me encanta compartir contigo incluso las cosas más pequeñas. No siempre necesitamos hacer algo extraordinario para que un momento sea especial. A veces basta con hablar un ratito, reírnos por cualquier tontería, jugar, contarnos cómo estuvo nuestro día o simplemente acompañarnos. Incluso cuando no estamos hablando y cada uno está haciendo sus cosas, significan muchísimo para mí.",
    "También quiero que sepas que no tienes que enfrentar todo sola. Si algún día estás triste, si tienes un mal día o simplemente necesitas desahogarte, quiero que sepas que puedes contar conmigo. Quisiera poder estar ahí para escucharte, acompañarte, darte un abrazo y hacerte sentir que no estás sola. No siempre voy a tener las respuestas para todo, pero sí puedo ofrecerte mi compañía, mi cariño y mis ganas de apoyarte.",
    "Quiero estar para ti en los días bonitos y también en los complicados. No solamente cuando estés feliz o cuando todo esté bien. También quiero acompañarte cuando estés cansada, cuando tengas miedo, cuando no sepas qué hacer o cuando necesites un poquito de tranquilidad. Puedes ser tú, con tus días buenos, tus días malos, tus preocupaciones y tus sentimientos.",
    "Hay una frase que una vez te dije y que quiero volver a repetirte: para todo hay solución, menos para dejar de amar. Y es que cuando quiero algo de verdad, busco la forma de conseguirlo, de cuidarlo y de hacerlo funcionar. No quiero prometerte que todo será perfecto, porque sé que podemos equivocarnos, pero sí quiero prometerte que mis sentimientos son sinceros y que, mientras los dos queramos caminar juntos, voy a poner de mi parte para que lo nuestro siga creciendo.",
    "Y hay algo muy bonito que me pasa contigo: tu carita y tú me transmiten tranquilidad y paz. Hay momentos en los que simplemente verte o escucharte me hace sentir mejor. Me gusta esa sensación de tenerte cerquita, de saber de ti y de poder compartir un ratito contigo. Son detalles que quizás parecen pequeños, pero que yo guardo con muchísimo cariño.",
    "Mi niña, no sé si alguna vez voy a encontrar las palabras exactas para explicarte cuánto te amo, cuánto te quiero y cuánto te adoro. Pero quiero que sepas que nada de lo que te digo es por compromiso. Todo lo que te expreso sale de mi corazón. No te escribo todo esto para que me prometas nada ni para que sientas que tienes que responderme de alguna manera. Te lo escribo porque quiero que conozcas lo que hay en mi corazón.",
    "Si pudiera pedir algo, sería poder seguir compartiendo muchos días contigo. Seguir deseándote buenos días, preguntarte cómo estás, molestarte un poquito, hacerte reír, jugar contigo y terminar el día deseándote buenas noches. Quiero seguir creando recuerdos, de esos que después podamos recordar y que nos saquen una sonrisa.",
    "Te amo muchísimo, mi amor. Te quiero, te adoro y deseo de todo corazón que sigamos así, cerquita aunque sea a través de una pantalla. Y nunca olvides que aquí tienes a alguien que te piensa, que se preocupa por ti, que quiere verte bien y que desea seguir estando a tu lado.",
    "Te mando muchísimos besitos y un abrazo enorme, de esos que quisiera darte ahora mismo y no soltarte durante un buen rato.",
  ],
  closing: "Te amo, mi bonita. ❤️‍🩹",
  signature: "Con muchísimo amor, tu niño.",
};

export const song = { title: "", artist: "", youtubeId: "" };
export const wishes = ["Que nunca nos falten las risas.", "Más partidas, conversaciones y llamadas.", "Que algún día podamos convertir la distancia en un abrazo, si los dos lo queremos.", "Que sigamos creciendo sin dejar de ser nosotros.", "Que cada mañana encuentres un motivo para sonreír.", "Que nunca dudes de lo especial y valiosa que eres.", "Que tengas paz en los días difíciles y alegría en los días bonitos.", "Que tus sueños encuentren caminos para hacerse realidad.", "Que siempre te sientas querida, respetada y libre de ser tú misma."];
