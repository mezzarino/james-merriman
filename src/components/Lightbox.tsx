"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CldImage } from "next-cloudinary";
import { useCallback, useEffect, useState } from "react";

import { Photo } from "@/types/photo";

type LightboxProps = {
  photo: Photo;
  nextPhoto?: Photo;
  prevPhoto?: Photo;
  nextNextPhoto?: Photo;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
};

export const Lightbox = ({
  photo,
  nextPhoto,
  prevPhoto,
  nextNextPhoto,
  onClose,
  onNext,
  onPrev,
}: LightboxProps) => {
  const shouldReduceMotion = useReducedMotion();
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  const [direction, setDirection] = useState<"next" | "prev" | null>(null);

  const buildUrl = useCallback(
    (id: string, format?: string) =>
      `https://res.cloudinary.com/${cloudName}/image/upload/f_auto,q_auto/${id}.${format || "jpg"}`,
    [cloudName],
  );

  const buildBlurUrl = (id: string, format?: string) =>
    `https://res.cloudinary.com/${cloudName}/image/upload/w_50,q_10,e_blur:1000/${id}.${format || "jpg"}`;

  // ✅ Smart preload (replaces <link preload>)
  useEffect(() => {
    const preload = (p?: Photo) => {
      if (!p) return;
      const img = new window.Image();
      img.src = buildUrl(p.public_id, p.format);
    };

    preload(nextPhoto);
    preload(prevPhoto);

    if (direction === "next" && nextNextPhoto) {
      preload(nextNextPhoto);
    }
  }, [buildUrl, nextPhoto, prevPhoto, nextNextPhoto, direction]);

  // ✅ Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();

      if (e.key === "ArrowRight") {
        setDirection("next");
        onNext();
      }

      if (e.key === "ArrowLeft") {
        setDirection("prev");
        onPrev();
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose, onNext, onPrev]);

  return (
    <>
      {/* ✅ Overlay */}
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs"
        role="dialog"
        aria-modal="true"
        aria-label={photo.alt}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* ✅ Close */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 text-2xl text-white"
          aria-label="Close image"
        >
          ✕
        </button>

        {/* ✅ Click zones */}
        <button
          onClick={() => {
            setDirection("prev");
            onPrev();
          }}
          className="absolute top-0 left-0 z-10 h-full w-1/2 cursor-w-resize focus:outline-hidden"
          aria-label="Previous image"
        />

        <button
          onClick={() => {
            setDirection("next");
            onNext();
          }}
          className="absolute top-0 right-0 z-10 h-full w-1/2 cursor-e-resize focus:outline-hidden"
          aria-label="Next image"
        />

        {/* ✅ Image container */}
        <div className="relative flex w-full max-w-5xl items-center justify-center px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={photo.public_id}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(e, info) => {
                const offset = info.offset.x;
                const velocity = info.velocity.x;

                const SWIPE_THRESHOLD = 120;
                const SWIPE_VELOCITY = 400;

                if (offset < -SWIPE_THRESHOLD || velocity < -SWIPE_VELOCITY) {
                  setDirection("next");
                  onNext();
                }

                if (offset > SWIPE_THRESHOLD || velocity > SWIPE_VELOCITY) {
                  setDirection("prev");
                  onPrev();
                }
              }}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={
                shouldReduceMotion ? { duration: 0 } : { duration: 0.25, ease: "easeInOut" }
              }
              className="relative flex w-full cursor-grab items-center justify-center active:cursor-grabbing"
            >
              <CldImage
                src={`https://res.cloudinary.com/${cloudName}/image/upload/v${photo.version}/${photo.public_id}.${photo.format}`}
                preserveTransformations
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                placeholder="blur"
                blurDataURL={buildBlurUrl(photo.public_id, photo.format)}
                quality="auto"
                format="auto"
                loading="eager"
                decoding="async"
                overlays={[
                  {
                    publicId: "james-merriman-watermark",
                    width: "1.5",
                    crop: "scale",
                    effects: [{ opacity: 40 }],
                    position: { gravity: "center" },
                  },
                ]}
                className="h-auto w-full rounded-lg object-contain"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ✅ Nav buttons */}
        <button
          onClick={() => {
            setDirection("prev");
            onPrev();
          }}
          className="absolute left-6 z-20 text-3xl text-white"
          aria-label="Previous image"
        >
          ←
        </button>

        <button
          onClick={() => {
            setDirection("next");
            onNext();
          }}
          className="absolute right-6 z-20 text-3xl text-white"
          aria-label="Next image"
        >
          →
        </button>
      </motion.div>
    </>
  );
};
