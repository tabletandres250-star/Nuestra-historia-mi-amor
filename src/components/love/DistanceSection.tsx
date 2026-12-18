import { Heart, MapPin, Navigation } from "lucide-react";

import { Reveal, SectionHeading } from "./Reveal";

const MY_PLACE = { lat: -33.2640487, lng: -70.8933116 };
const HER_PLACE = { lat: -29.8387020, lng: -71.1177920 };

function distanceKm(a: typeof MY_PLACE, b: typeof HER_PLACE) {
  const radians = (degrees: number) => (degrees * Math.PI) / 180;
  const earthRadiusKm = 6371.0088;
  const dLat = radians(b.lat - a.lat);
  const dLng = radians(b.lng - a.lng);
  const lat1 = radians(a.lat);
  const lat2 = radians(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * earthRadiusKm * Math.asin(Math.sqrt(h));
}

const KM_APART = distanceKm(MY_PLACE, HER_PLACE);
const ROUTE_URL = `https://www.google.com/maps/dir/?api=1&origin=${MY_PLACE.lat},${MY_PLACE.lng}&destination=${HER_PLACE.lat},${HER_PLACE.lng}`;

export function DistanceSection() {
  return (
    <section id="distancia" aria-labelledby="distancia-titulo" className="scroll-mt-8 px-5 py-20 sm:py-28">
      <SectionHeading eyebrow="Dos lugares, un mismo cariño" title="Nuestra distancia" id="distancia-titulo">
        Un puntito para ti, otro para mí. Y un camino que algún día ojalá podamos recorrer juntos.
      </SectionHeading>
      <Reveal className="mx-auto max-w-3xl">
        <div className="glass shadow-soft overflow-hidden rounded-3xl p-5 sm:p-8">
          <div className="relative isolate min-h-64 overflow-hidden rounded-2xl border border-pink/20 bg-[radial-gradient(ellipse_at_20%_15%,color-mix(in oklab, var(--pink) 18%, transparent),transparent_55%),radial-gradient(ellipse_at_85%_90%,color-mix(in oklab, var(--violet) 22%, transparent),transparent_50%),linear-gradient(145deg,color-mix(in oklab, var(--secondary) 85%, transparent),var(--background))] p-5 sm:min-h-72">
            <div aria-hidden="true" className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(color-mix(in oklab, var(--pink) 70%, transparent) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
            <svg aria-hidden="true" viewBox="0 0 600 260" className="absolute inset-0 h-full w-full">
              <path d="M105 72 C190 5 390 245 495 183" fill="none" stroke="var(--pink)" strokeWidth="3" strokeDasharray="8 9" strokeLinecap="round" />
              <path d="M105 72 C190 5 390 245 495 183" fill="none" stroke="var(--pink)" strokeWidth="13" opacity=".10" strokeLinecap="round" />
            </svg>
            <div className="absolute left-[8%] top-[15%] flex flex-col items-center text-center">
              <span className="bg-love shadow-glow flex size-12 items-center justify-center rounded-full text-primary-foreground"><Heart className="size-5 fill-current" /></span>
              <span className="mt-2 rounded-full bg-background/80 px-3 py-1 text-xs font-medium backdrop-blur">Yo ❤️</span>
              <span className="mt-1 text-[10px] text-muted-foreground">Mi lugar</span>
            </div>
            <div className="absolute right-[7%] bottom-[13%] flex flex-col items-center text-center">
              <span className="bg-love shadow-glow flex size-12 items-center justify-center rounded-full text-primary-foreground"><Heart className="size-5 fill-current" /></span>
              <span className="mt-2 rounded-full bg-background/80 px-3 py-1 text-xs font-medium backdrop-blur">Tú ❤️</span>
              <span className="mt-1 text-[10px] text-muted-foreground">Tu lugar</span>
            </div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-pink/30 bg-background/85 px-3 py-2 text-center shadow-soft backdrop-blur">
              <p className="font-display text-xl font-semibold text-pink">{KM_APART.toLocaleString("es-CL", { maximumFractionDigits: 1 })} km</p>
              <p className="text-[10px] text-muted-foreground">en línea recta</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl bg-background/40 p-4">
              <MapPin className="size-5 shrink-0 text-pink" />
              <div><p className="font-medium">Mi ubicación</p><p className="text-xs text-muted-foreground">-33.2640487, -70.8933116</p></div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-background/40 p-4">
              <MapPin className="size-5 shrink-0 text-pink" />
              <div><p className="font-medium">Tu ubicación</p><p className="text-xs text-muted-foreground">-29.8387020, -71.1177920</p></div>
            </div>
          </div>
          <a href={ROUTE_URL} target="_blank" rel="noreferrer" className="bg-love shadow-glow mt-5 flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-center text-sm font-semibold text-primary-foreground transition hover:scale-[1.01]">
            <Navigation className="size-4" /> Abrir nuestro recorrido en Google Maps
          </a>
          <p className="mt-3 text-center text-xs text-muted-foreground">La distancia mostrada es la distancia directa entre los dos puntos; Google Maps abrirá el recorrido y las opciones de ruta.</p>
        </div>
      </Reveal>
    </section>
  );
}
