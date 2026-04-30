import { NextResponse } from "next/server";

import { syncLztMarket } from "@/lib/lzt";

export const runtime = "nodejs";

export async function POST() {
  const result = await syncLztMarket();

  return NextResponse.json({
    ...result,
    nextSteps: [
      "Persist normalized listings in PostgreSQL or MongoDB.",
      "Cache category responses in Redis for 10-30 minutes.",
      "Mark previously synced listings unavailable when missing from LZT.",
    ],
  });
}

export async function GET() {
  return POST();
}
