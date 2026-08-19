"use client";

import Image from "next/image";
import { useState } from "react";

import type { ProjectImage } from "@/types";

/**
 * Large image plus a thumbnail strip. Client component because it holds
 * the selected index.
 *
 * With a single image it renders just the image — no strip, no counter,
 * no dead UI for projects that only have a cover.
 */
export function ProjectGallery({
  images,
  title,
}: {
  images: ProjectImage[];
  title: string;
}) {
  const [active, setActive] = useState(0);
  const current = images[active];

  if (!current) return null;

  // Left/right arrows move through the strip when it has focus.
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setActive((i) => (i + 1) % images.length);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActive((i) => (i - 1 + images.length) % images.length);
    }
  };

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-line">
        <Image
          src={current.src}
          alt={current.alt}
          width={current.width}
          height={current.height}
          className="h-full w-full object-cover"
          sizes="(max-width: 860px) 100vw, 50vw"
          priority
        />
      </div>

      {images.length > 1 ? (
        <>
          <div className="my-3 flex justify-between font-mono text-[10px] tracking-[0.12em] text-dim uppercase">
            <span>{title}</span>
            <span>
              {active + 1} / {images.length}
            </span>
          </div>

          <div
            className="flex gap-2"
            role="group"
            aria-label={`${title} screenshots`}
            onKeyDown={onKeyDown}
          >
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={index === active}
                aria-label={`Show screenshot ${index + 1}: ${image.alt}`}
                className={
                  "relative aspect-[16/10] w-[72px] overflow-hidden rounded border transition-opacity " +
                  (index === active
                    ? "border-accent opacity-100"
                    : "border-line opacity-45 hover:opacity-80")
                }
              >
                <Image
                  src={image.src}
                  alt=""
                  width={image.width}
                  height={image.height}
                  className="h-full w-full object-cover"
                  sizes="72px"
                />
              </button>
            ))}
          </div>
        </>
      ) : null}

      {current.caption ? (
        <p className="mt-3 text-[13px] text-muted">{current.caption}</p>
      ) : null}
    </div>
  );
}
