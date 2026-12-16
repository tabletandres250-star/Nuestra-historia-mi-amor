import { Heart, ImagePlus } from "lucide-react";

import type { Photo } from "@/content/story";
import { cn } from "@/lib/utils";

/** Shows the real photo when there is one, and a soft placeholder until then. */
export function PhotoFrame({
  photo,
  className,
  compact = false,
  decorative = false,
  number,
}: {
  photo: Photo;
  className?: string;
  compact?: boolean;
  decorative?: boolean;
  /** Position in the photo list, shown on the placeholder so each frame is easy to tell apart. */
  number?: number;
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-lg bg-wine", className)}>
      {photo.src ? (
        <img
          src={photo.src}
          alt={decorative ? "" : photo.alt}
          loading={compact ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": photo.alt })}
          data-placeholder="true"
          className="flex h-full w-full flex-col items-center justify-center bg-linear-to-br from-wine via-secondary to-accent/60 p-2 text-center text-pink"
        >
          {compact ? (
            <Heart className="size-5" strokeWidth={1.5} />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1 rounded-sm border border-dashed border-pink/50">
              <ImagePlus className="size-7" strokeWidth={1.5} />
              <span className="font-script text-2xl leading-tight">
                {number ? `Foto ${number}` : "Tu foto aquí"}
              </span>
              <span className="text-[0.7rem] tracking-wide text-foreground/80 uppercase">Por reemplazar</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}