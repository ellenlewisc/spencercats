"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { prefetchViewerImage, rememberGridCopy } from "@/lib/image-url";
import { tiltFor } from "@/lib/tilt";
import type { CatImage } from "@/lib/types";

interface PolaroidProps {
  cat: CatImage;
  index: number;
  animateIn: boolean;
  onOpen: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

const PRELOADED_COUNT = 4;
// Matches the grid: 2 columns on phones, 3 from 640px, 4 from 1024px inside a 1216px-wide content area.
const GRID_SIZES = "(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 290px";

export function Polaroid({ cat, index, animateIn, onOpen }: PolaroidProps) {
  // Server-rendered photos show as soon as the browser paints them, without waiting for JavaScript.
  const [loaded, setLoaded] = useState(!animateIn);
  const tilt = tiltFor(cat.key);
  const tapeTilt = tiltFor(`${cat.key}-tape`, 8);
  const prefetch = () => prefetchViewerImage(cat.url);

  return (
    <motion.li
      className="mb-6 break-inside-avoid sm:mb-8"
      initial={animateIn ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: Math.min(index % 24, 8) * 0.05 }}
    >
      <button
        type="button"
        onClick={onOpen}
        onPointerEnter={prefetch}
        onPointerDown={prefetch}
        onFocus={prefetch}
        style={{ "--tilt": `${tilt}deg` } as React.CSSProperties}
        className="group relative block w-full rotate-(--tilt) rounded-[3px] bg-photo p-3 pb-4 text-left shadow-photo transition-[transform,box-shadow] duration-300 ease-out hover:z-10 hover:-translate-y-1 hover:rotate-0 hover:shadow-photo-lift focus-visible:rotate-0 motion-reduce:transition-none sm:pb-5"
      >
        <span
          aria-hidden
          style={{ "--tape-tilt": `${tapeTilt}deg` } as React.CSSProperties}
          className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 rotate-(--tape-tilt) bg-tape shadow-[0_1px_2px_rgb(0_0_0/0.08)]"
        />
        <span className={`block overflow-hidden rounded-[2px] bg-photo-empty ${loaded ? "" : "animate-pulse"}`}>
          <Image
            src={cat.url}
            alt={cat.caption || "A cat photo"}
            width={480}
            height={600}
            sizes={GRID_SIZES}
            preload={index < PRELOADED_COUNT}
            onLoad={(event) => {
              rememberGridCopy(cat.url, event.currentTarget.currentSrc);
              setLoaded(true);
            }}
            className={`h-auto w-full transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
          />
        </span>
        {cat.caption && (
          <span className="mt-3 line-clamp-2 block px-1 font-hand text-xl leading-6 text-photo-ink sm:text-2xl sm:leading-7">
            {cat.caption}
          </span>
        )}
      </button>
    </motion.li>
  );
}
