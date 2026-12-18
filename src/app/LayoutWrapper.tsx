"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { ConsentBanner } from "@/components/analytics/ConsentBanner";
import { Footer } from "@/components/Footer";
import ReadingProgress from "@/components/ui/readingProgress";

export default function LayoutWrapper({
  children,
  isStories,
}: {
  children: React.ReactNode;
  isStories: boolean;
}) {
  return (
    <div style={isStories ? { margin: 0 } : undefined}>
      {!isStories ? (
        <>
          <a
            href="#main"
            className="sr-only z-50 rounded bg-white px-4 py-2 text-black shadow-sm focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
          >
            Skip to main content
          </a>

          <ReadingProgress />

          {children}

          <Footer />
          <SpeedInsights />
          <Analytics />
          <ConsentBanner />
        </>
      ) : (
        children
      )}
    </div>
  );
}
