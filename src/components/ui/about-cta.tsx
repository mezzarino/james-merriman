"use client";

import { AspectRatio } from "@radix-ui/react-aspect-ratio";
import Image from "next/image";
import Link from "next/link";

export function AboutCta() {
  return (
    <article className="mt-4 lg:sticky lg:top-4">
      <Link href="/about" className="group block overflow-hidden rounded-lg bg-muted">
        <AspectRatio ratio={16 / 9} className="w-full">
          <Image
            src="/images/james-merriman.jpg"
            alt="James Merriman, travel writer and photographer"
            fill
            quality={75}
            sizes="(max-width: 1024px) 100vw, 25vw"
            placeholder="blur"
            blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODQwIiBoZWlnaHQ9IjYzMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iODQwIiBoZWlnaHQ9IjYzMCIgZmlsbD0iI2VlZWVlZSIvPjwvc3ZnPg=="
            className="
              motion-reduce:transition-non size-full object-cover object-center
                  transition-transform duration-300
                  group-hover:scale-105
                  motion-reduce:transform-none
              "
            priority={false}
          />
        </AspectRatio>

        <div
          className="
prose prose-sm p-4 transition-colors
  duration-300 group-hover:text-primary
  motion-reduce:transition-none
  dark:prose-invert
"
        >
          <p className="font-bold">Meet James Merriman, Travel Writer & Storyteller</p>
          <p>
            James Merriman writes narrative travel stories exploring landscapes and communities
            across the world, capturing the quieter stories of remote and often overlooked
            destinations.
          </p>
          <span className="mt-2 inline-block font-semibold group-hover:text-primary">
            Learn more about James Merriman’s travel writing
          </span>
        </div>
      </Link>
    </article>
  );
}
