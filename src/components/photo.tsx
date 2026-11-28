import { CameraIcon } from "lucide-react";
import Image from "next/image";

import { cn } from "@/lib/utils";

interface Props {
  src: string | null;
  alt: string;
  /** Texto do espaço reservado enquanto não há foto. */
  label: string;
  sizes: string;
  priority?: boolean;
  quality?: 75 | 90;
  className?: string;
}

export function Photo({ src, alt, label, sizes, priority, quality, className }: Props) {
  return (
    <div className={cn("relative overflow-hidden bg-wine-deep", className)}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={quality} className="object-cover" />
      ) : (
        <div className="photo-slot absolute inset-0 grid place-content-center justify-items-center gap-2 p-4 text-center text-white">
          <CameraIcon className="size-7 text-accent" aria-hidden="true" />
          <p className="text-sm font-semibold">{label}</p>
        </div>
      )}
    </div>
  );
}
