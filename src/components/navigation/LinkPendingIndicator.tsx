"use client";

import { useLinkStatus } from "next/link";

import { cn } from "@/lib/utils";

export function LinkPendingIndicator() {
  const { pending } = useLinkStatus();

  return (
    <span
      aria-hidden="true"
      className={cn(
        "ml-2 inline-block size-3 shrink-0 rounded-full border-2 border-current border-r-transparent opacity-0 transition-opacity delay-150 duration-200 motion-reduce:transition-none",
        pending && "animate-spin opacity-70 motion-reduce:animate-none",
      )}
    />
  );
}
