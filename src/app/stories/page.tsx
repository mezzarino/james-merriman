import Script from "next/script";

import { config } from "@/config";
import { organizationId, personId } from "@/lib/structuredData";

const stories = [
  {
    slug: "afghanistan-anxious-explorer",
    title: "Afghanistan",
    subtitle: "The Anxious Explorer",
    image:
      "https://stories.jamesmerriman.co.uk/stories/afghanistan-anxious-explorer/images/cover.jpg",
  },
];

export const metadata = {
  title: "Stories | James Merriman",
  description: "Visual travel narratives by James Merriman.",

  openGraph: {
    title: "Stories | James Merriman",
    description: "Visual travel narratives by James Merriman.",
    url: "https://stories.jamesmerriman.co.uk/",
    siteName: "James Merriman",
    images: [
      {
        url: "https://stories.jamesmerriman.co.uk/stories/afghanistan-anxious-explorer/images/cover.jpg",
        width: 720,
        height: 1280,
      },
    ],
    type: "website",
  },

  alternates: {
    canonical: "https://stories.jamesmerriman.co.uk/",
  },

  twitter: {
    card: "summary_large_image",
    title: "Stories | James Merriman",
    description: "Visual travel narratives by James Merriman.",
    images: [
      "https://stories.jamesmerriman.co.uk/stories/afghanistan-anxious-explorer/images/cover.jpg",
    ],
  },
};

export default function StoriesPage() {
  return (
    <>
      {/* ✅ Structured Data */}
      <Script
        id="stories-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CollectionPage",
                "@id": "https://stories.jamesmerriman.co.uk/#collectionpage",
                url: "https://stories.jamesmerriman.co.uk/",
                name: "Stories | James Merriman",
                description:
                  "Visual travel stories and photo essays by British & Irish travel writer and photographer James Merriman.",
                isPartOf: {
                  "@id": "https://stories.jamesmerriman.co.uk/#website",
                },
                about: {
                  "@id": personId,
                },
                publisher: {
                  "@id": organizationId,
                },
                breadcrumb: {
                  "@id": "https://stories.jamesmerriman.co.uk/#breadcrumb",
                },
                mainEntity: {
                  "@type": "ItemList",
                  name: "Stories",
                  itemListElement: stories.map((story, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    item: {
                      "@id": `https://stories.jamesmerriman.co.uk/${story.slug}#article`,
                      url: `https://stories.jamesmerriman.co.uk/${story.slug}`,
                      name: `${story.title} — ${story.subtitle}`,
                    },
                  })),
                },
              },
              {
                "@type": "WebSite",
                "@id": "https://stories.jamesmerriman.co.uk/#website",
                url: "https://stories.jamesmerriman.co.uk/",
                name: "Visual Stories | James Merriman",
                publisher: {
                  "@id": `${config.baseUrl}#organization`,
                },
                inLanguage: "en-GB",
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://stories.jamesmerriman.co.uk/#breadcrumb",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "James Merriman",
                    item: `${config.baseUrl}/`,
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Stories",
                    item: "https://stories.jamesmerriman.co.uk/",
                  },
                ],
              },
            ],
          }),
        }}
      />

      {/* ✅ UI */}
      <main className="min-h-screen bg-linear-to-r from-blue-900 to-gray-900 p-8 text-white">
        {/* Header */}
        <header className="mb-12 max-w-3xl">
          <h1 className="mb-3 text-2xl font-semibold sm:text-3xl">Visual Travel Stories</h1>
          <p className="text-base text-white/80 sm:text-lg">
            Documentary-style visual narratives from remote and complex destinations, captured by
            travel writer James Merriman.
          </p>
        </header>

        {/* Stories grid */}
        <section
          aria-label="Stories"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {stories.map((story) => (
            <a key={story.slug} href={`/${story.slug}`} className="group focus:outline-none">
              <article className="relative transform overflow-hidden rounded-lg bg-black/40 backdrop-blur-sm transition group-hover:-translate-y-1 group-hover:shadow-2xl focus-visible:ring-2 focus-visible:ring-white/70">
                {/* Image */}
                <div
                  className="aspect-9/16 bg-cover bg-center"
                  style={{ backgroundImage: `url(${story.image})` }}
                />

                {/* ✅ Gradient overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />

                {/* Text overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h2 className="mb-1 text-sm leading-tight font-semibold">{story.title}</h2>
                  <p className="mb-2 text-xs text-white/80">{story.subtitle}</p>

                  {/* ✅ Micro‑CTA */}
                  <span className="text-xs text-white/60 transition group-hover:text-white">
                    View story →
                  </span>
                </div>
              </article>
            </a>
          ))}
        </section>
      </main>
    </>
  );
}
