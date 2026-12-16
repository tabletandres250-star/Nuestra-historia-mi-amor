// Everything the gift says or shows lives here, so wording, photos and the song
// can change without touching the layout.
//
// Honesty rule: these are personal recollections, not verified chat records.
// Do not add quotes, dates, counts or milestones that cannot be confirmed.

export type Photo = {
  /** Add the real photo's address here; without it a soft placeholder is shown. */
  src?: string;
  alt: string;
  caption: string;
};

export const site = {
  title: "Nuestra historia, mi amor",
  year: "2026",
  greeting: "Para ti, mi amor",
};

/** The day counted as the beginning of the story: May 1, 2026 (local time). */
export const storyStart = { year: 2026, month: 5, day: 1 };

export const timeline = [
  {
    icon: "game",
    when: "Primero",
    title: "Una partida de Free Fire",
    text: "Así nos cruzamos: jugando. No tengo guardada la fecha exacta, pero sí el recuerdo.",
  },
  {
    icon: "chat",
    when: "Después",
    title: "Conversaciones por TikTok",
    text: "Más adelante empezamos a hablar por TikTok. Tampoco sé el día exacto, y prefiero no inventarlo.",
  },
  {
    icon: "heart",
    when: "1 de mayo de 2026",
    title: "El día que yo cuento como nuestro comienzo",
    text: "Para mí, aquí empieza nuestra historia. Es la fecha que guardo con más cariño.",
  },
  {
    icon: "phone",
    when: "11 – 16 de diciembre de 2026",
    title: "Lo que guarda el chat",
    text: "La copia de nuestro WhatsApp que tengo solo cubre estos días. Lo demás vive en la memoria.",
  },
  {
    icon: "spark",
    when: "2027",
    title: "Lo que viene",
    text: "Una página en blanco, sin prisa.",
  },
] as const;

export const honestNote =
  "Esta historia está hecha de mis recuerdos, no de registros exactos. La copia del chat de WhatsApp que tengo está incompleta: solo cubre del 11 al 16 de diciembre de 2026. Por eso aquí no vas a encontrar frases citadas, cifras ni fechas que no pueda confirmar. Preferí dejar espacios en blanco antes que inventar algo.";

// HOW TO REPLACE A PLACEHOLDER: each line below is one numbered frame ("Foto 1",
// "Foto 2"...) in the gallery, and the first four also drift around the heart.
// Add `src` with the real photo, and describe it in `alt` and `caption`, e.g.
//   { src: fotoPlaya, alt: "Los dos en la playa", caption: "Ese día" },
// Only use genuine photos. Add or remove lines to change how many frames show.
export const photos: Photo[] = [
  { alt: "Espacio reservado para una foto nuestra", caption: "Recuerdo 1" },
  { alt: "Espacio reservado para una foto nuestra", caption: "Recuerdo 2" },
  { alt: "Espacio reservado para una foto nuestra", caption: "Recuerdo 3" },
  { alt: "Espacio reservado para una foto nuestra", caption: "Recuerdo 4" },
  { alt: "Espacio reservado para una foto nuestra", caption: "Recuerdo 5" },
  { alt: "Espacio reservado para una foto nuestra", caption: "Recuerdo 6" },
];

export const letter = {
  opening: "Mi amor:",
  paragraphs: [
    "No sé escribir cartas perfectas, pero quería que este año terminara con algo hecho solo para ti.",
    "Cuando pienso en cómo empezó todo, me da ternura: primero una partida de Free Fire, después las conversaciones por TikTok. Para mí, nuestra historia comienza el 1 de mayo de 2026, y guardo esa fecha con mucho cariño.",
    "No recuerdo cada palabra ni cada día con exactitud, y no quiero inventarlos. Lo que sí tengo claro es lo que siento: gratitud por haberte conocido y alegría cada vez que apareces.",
    "No te pido nada con esta carta. No tienes que responder de ninguna manera, ni sentir lo mismo, ni ir a mi ritmo. Solo quería que supieras que te quiero, que te respeto y que valoro quién eres, con tus tiempos y tus decisiones.",
    "Para 2027 no te traigo promesas grandes. Te traigo un deseo sencillo: que te vaya bonito, que estés bien y, si tú también lo quieres, seguir escribiendo esta historia contigo, paso a paso.",
  ],
  closing: "Feliz Año Nuevo, mi amor.",
  signature: "Con todo mi cariño, quien te quiere",
};

export const song: { src: string | null; title: string; artist: string } = {
  // Put the song file's address here to keep it for everyone who opens the gift.
  src: null,
  title: "Nuestra canción",
  artist: "Todavía por elegir",
};

export const wishes = [
  "Que no falten las risas.",
  "Más partidas y más conversaciones.",
  "Que cada quien crezca a su ritmo.",
  "Que estés bien, siempre.",
];