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

export const honestNote = "Esta línea del tiempo cuenta los recuerdos que me compartiste. El 1 de mayo de 2026 es la fecha que elegiste como comienzo de vuestra historia; el primer encuentro en Free Fire fue antes. La copia disponible de WhatsApp está incompleta y no contiene todas las conversaciones ni todos los registros de llamadas, así que no añadí cifras ni fechas que no se puedan confirmar.";

export const photos: Photo[] = [
  { src: ella1, alt: "Su sonrisa durante una videollamada", caption: "Tu sonrisa es de mis cosas favoritas. ❤️" },
  { src: ella2, alt: "Ella frente al espejo", caption: "Qué bonita te ves, mi niña. 🥹" },
  { src: ella3, alt: "Un retrato suyo", caption: "Si pudiera, guardaría cada instante de ti. 💗" },
  { src: "/photos/ella-vestido-burdeos.webp", alt: "Ella frente al espejo con un vestido burdeos", caption: "Qué hermosa te ves, mi amor. Si pudiera, me quedaría mirándote así por siempre. ❤️" },
  { src: "/photos/ella-corona-flores.webp", alt: "Retrato de ella con una corona de flores rosas", caption: "No necesitas hacer nada para ser especial; tu sonrisa y tu forma de ser ya hacen que seas única para mí. 🌷" },
];

export const letter = {
  opening: "Mi amor:",
  paragraphs: [
    "Quería regalarte algo que no fuera solamente un mensaje, sino un pequeño lugar donde pudiéramos mirar todo lo que nos ha traído hasta aquí.",
    "A veces vuelvo al principio y me da mucha ternura pensar que todo empezó en una partida de Isla Social en Free Fire. Te mandé solicitud, me aceptaste y al comienzo apenas hablábamos. Había partidas, saludos cortitos y esas idas y vueltas en las que desaparecíamos y luego volvíamos a coincidir.",
    "Con el tiempo empezamos a jugar más seguido y a hablar por TikTok. Poco a poco hubo más confianza: nos contábamos nuestras cosas, nos preguntábamos cómo estábamos, si habíamos comido y cómo nos había ido. Después llegó WhatsApp, las llamadas y esas noches en las que nos quedábamos dormidos acompañándonos a la distancia.",
    "Para mí, el 1 de mayo de 2026 es el comienzo de nuestra historia. Sé que no están todos los mensajes y que todavía no nos hemos visto en persona, pero eso no hace que lo que siento sea menos real. No necesito inventar recuerdos ni prometer cosas imposibles: me basta con valorar cada momento que hemos compartido.",
    "No quiero que esta sorpresa te haga sentir presión. Quiero que la recibas como lo que es: un regalo hecho con cariño, para decirte que me alegra haberte encontrado y que, si tú también quieres, me encantaría seguir construyendo esta historia contigo, paso a paso.",
  ],
  closing: "Feliz Año Nuevo, mi amor. Que 2027 nos encuentre con más motivos para sonreír.",
  signature: "Con todo mi cariño, quien te quiere",
};

export const song = { title: "", artist: "", youtubeId: "" };
export const wishes = ["Que nunca nos falten las risas.", "Más partidas, conversaciones y llamadas.", "Que algún día podamos convertir la distancia en un abrazo, si los dos lo queremos.", "Que sigamos creciendo sin dejar de ser nosotros."];
