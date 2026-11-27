"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { images, blurFor, type ImageKey } from "@/data/images";
import { cn } from "@/lib/utils";
import { Monogram } from "@/components/illustrations/Logo";

type Props = Omit<ImageProps, "src" | "alt" | "placeholder" | "blurDataURL"> & {
  image: ImageKey;
  alt?: string;
  /** Apply the warm colour grade overlay */
  grade?: boolean;
  wrapperClassName?: string;
};

/**
 * next/image with: alt text from /data/images.ts, blur placeholder in the image's warm tone,
 * a soft warm colour-grade overlay, and a branded fallback tile if a remote image fails.
 */
export function SmartImage({ image, alt, grade = true, className, wrapperClassName, fill, sizes, ...rest }: Props) {
  const img = images[image];
  const [failed, setFailed] = useState(false);
  return (
    <span className={cn("relative block overflow-hidden", grade && "photo-grade", wrapperClassName)} style={{ backgroundColor: img.tone }}>
      {failed ? (
        <span role="img" aria-label={alt ?? img.alt} className="absolute inset-0 flex items-center justify-center text-ink/40">
          <Monogram className="size-16" />
        </span>
      ) : fill ? (
        <Image
          src={img.src}
          alt={alt ?? img.alt}
          fill
          sizes={sizes ?? "100vw"}
          placeholder="blur"
          blurDataURL={blurFor(img.tone)}
          className={cn("object-cover", className)}
          onError={() => setFailed(true)}
          {...rest}
        />
      ) : (
        <Image
          src={img.src}
          alt={alt ?? img.alt}
          width={img.width}
          height={img.height}
          sizes={sizes ?? "100vw"}
          placeholder="blur"
          blurDataURL={blurFor(img.tone)}
          className={cn("h-auto w-full object-cover", className)}
          onError={() => setFailed(true)}
          {...rest}
        />
      )}
    </span>
  );
}
