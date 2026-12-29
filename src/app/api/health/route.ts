import { NextResponse } from "next/server";
import { checkDbHealth } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = await checkDbHealth();
  return NextResponse.json(
    {
      status: "ok",
      service: "clutchscale-site",
      entity: "1532516 B.C. LTD.",
      database: db,
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
