import { timingSafeEqual } from "node:crypto";

import { NextResponse } from "next/server";

import { getIndexNowUrls } from "@/lib/getIndexNowUrls";
import { submitToIndexNow } from "@/lib/indexnow";
import { isWithinLast24Hours } from "@/lib/indexnowUtils";

export async function POST(req: Request) {
  const token = process.env.INDEXNOW_DEPLOY_TOKEN?.trim();
  const auth = req.headers.get("authorization");
  const expectedAuth = token ? `Bearer ${token}` : null;

  const authorized =
    Boolean(auth && expectedAuth) &&
    auth!.length === expectedAuth!.length &&
    timingSafeEqual(Buffer.from(auth!), Buffer.from(expectedAuth!));

  if (!authorized) {
    return NextResponse.json(
      { error: "Unauthorized" },
      {
        status: 401,
        headers: {
          "Cache-Control": "private, no-store",
        },
      },
    );
  }

  const url = new URL(req.url);
  const force = url.searchParams.get("force") === "true";

  const entries = await getIndexNowUrls();

  const urlsToSubmit = force
    ? entries.map((entry) => entry.url)
    : entries
        .filter((entry) => {
          if (!entry.lastModified) return false;

          const lastModified =
            typeof entry.lastModified === "string"
              ? new Date(entry.lastModified)
              : entry.lastModified;

          return isWithinLast24Hours(lastModified);
        })
        .map((entry) => entry.url);

  if (urlsToSubmit.length === 0) {
    return NextResponse.json({
      success: true,
      submitted: 0,
      forced: force,
      message: "No URLs matched submission criteria",
    });
  }

  await submitToIndexNow(urlsToSubmit);

  return NextResponse.json({
    success: true,
    submitted: urlsToSubmit.length,
    forced: force,
  });
}
