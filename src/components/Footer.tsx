"use client";

import { Rss } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { LinkPendingIndicator } from "@/components/navigation/LinkPendingIndicator";
import { config } from "@/config";
import { MAIN_NAV } from "@/lib/navigation";

import { Button } from "./ui/button";
import { SocialLinks } from "./ui/social-links";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="container mx-auto my-8 max-w-6xl border-t border-border/50 px-4">
      {/* ✅ Logo */}
      <div className="mx-auto mb-6 flex justify-center pt-8">
        <Link href="/" aria-label="James Merriman home">
          <div className="relative aspect-18/10 w-35">
            <Image
              src="/james-merriman-travel-writer-logo-grey.png"
              alt="James Merriman – Travel Writer"
              fill
              className="object-contain"
              sizes="140px"
            />
          </div>
        </Link>
      </div>

      {/* ✅ Trust / context */}
      <p className="mb-6 text-center text-sm text-muted-foreground">
        James Merriman is an award-winning British &amp; Irish travel writer and photographer
        documenting culture, history and remote places worldwide.
      </p>

      {/* ✅ Social links */}
      <div className="mb-6 flex justify-center">
        <SocialLinks />
      </div>

      {/* ✅ Footer navigation */}
      <nav aria-label="Footer navigation" className="mb-8">
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground md:text-base">
          {MAIN_NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-hidden"
              >
                {item.label}
                <LinkPendingIndicator />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* ✅ Divider */}
      <div className="border-t border-border/50 pt-4" />

      {/* ✅ Bottom row */}
      <div className="flex flex-col items-center gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <ul className="flex flex-wrap justify-center gap-4 sm:justify-start">
          <li>
            <Link href="/privacy-policy" className="hover:text-foreground">
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link href="/accessibility" className="hover:text-foreground">
              Accessibility
            </Link>
          </li>
          <li>
            <Link href="/licencing" className="hover:text-foreground">
              Licencing
            </Link>
          </li>
          <li>
            <Link href="/commissions" className="hover:text-foreground">
              Commissions
            </Link>
          </li>
        </ul>

        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="icon">
            <Link href="/rss" aria-label="RSS feed">
              <Rss className="size-4" />
            </Link>
          </Button>

          <span>
            © {config.organization} {year}
          </span>
        </div>
      </div>

      {/* ✅ Divider */}
      <div className="mt-4 border-t border-border/50 pt-6" />

      {/* ✅ Trademark notice */}
      <div className="mt-0">
        <p className="text-center text-xs text-muted-foreground">
          The James Merriman® logo is a registered trademark. Registration number: UK00004378500.
        </p>
      </div>

      {/* ✅ Accreditation logos */}
      <div className="mt-4">
        <div className="flex justify-center">
          <div className="flex items-center gap-4 py-2">
            {/* Proudly Human */}
            <a
              href="https://www.proudlyhuman.org/certified/james-merriman"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View the ProudlyHuman™ verification certificate for James Merriman"
            >
              <div className="relative h-20 w-24">
                <Image
                  src="/images/creditation-logos/proudly-human-logo.png"
                  alt="My writing and photography has been independently verified as human-origin by ProudlyHuman™"
                  fill
                  sizes="96px"
                  loading="lazy"
                  className="object-contain opacity-90 transition-opacity hover:opacity-100 sm:opacity-95"
                />
              </div>
            </a>

            {/* One Planet Journey */}
            <a
              href="https://oneplanetjourney.com/about/deep-travel-ambassadors/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Find out more about James Merriman's role as a One Planet Journey - Deep Travel Ambassador"
            >
              <div className="relative size-22">
                <Image
                  src="/images/creditation-logos/opj-ambassador-logo.png"
                  alt="One Planet Journey - Deep Travel Ambassador logo"
                  fill
                  sizes="88px"
                  loading="lazy"
                  className="object-contain opacity-90 transition-opacity hover:opacity-100 sm:opacity-95"
                />
              </div>
            </a>

            {/* CIOJ */}
            <a
              href="https://cioj.org/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View The Chartered Institute of Journalists website"
            >
              <div className="relative h-28 w-22">
                <Image
                  src="/images/creditation-logos/cioj-logo.png"
                  alt="The Chartered Institute of Journalists logo"
                  fill
                  sizes="88px"
                  loading="lazy"
                  className="object-contain opacity-90 transition-opacity hover:opacity-100 sm:opacity-95"
                />
              </div>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
