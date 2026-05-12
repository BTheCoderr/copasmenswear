"use client";

import Image, { type ImageProps } from "next/image";
import { useCallback, useState } from "react";

import { EDITORIAL_IMAGE_BLUR } from "@/lib/site-images";

export type EditorialImageProps = Omit<
  ImageProps,
  "placeholder" | "blurDataURL" | "onLoadingComplete" | "onError"
> & {
  /** Extra classes on the wrapper (should establish size for `fill` images). */
  className?: string;
  /** Classes applied to the underlying `next/image` element. */
  imageClassName?: string;
  onLoadingComplete?: ImageProps["onLoadingComplete"];
};

/**
 * Remote editorial image with dark base, LQIP blur, fade-in, and error soft-fail
 * (no broken-image chrome — graphite shell remains).
 */
export function EditorialImage({
  className = "",
  imageClassName = "",
  onLoadingComplete,
  priority,
  src,
  alt,
  ...rest
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const handleComplete = useCallback(
    (img: HTMLImageElement) => {
      setLoaded(true);
      onLoadingComplete?.(img);
    },
    [onLoadingComplete],
  );

  return (
    <div
      className={`relative isolate bg-graphite ${className}`}
      data-editorial-image={failed ? "error" : loaded ? "ready" : "loading"}
    >
      {!failed && (
        <Image
          alt={alt}
          src={src}
          placeholder="blur"
          blurDataURL={EDITORIAL_IMAGE_BLUR}
          priority={priority}
          onLoadingComplete={handleComplete}
          onError={() => setFailed(true)}
          className={`object-cover transition-opacity duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity] motion-reduce:transition-none ${
            loaded ? "opacity-100" : "opacity-0"
          } ${imageClassName}`}
          {...rest}
        />
      )}
    </div>
  );
}
