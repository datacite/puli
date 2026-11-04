import { NextResponse } from "next/server";
import { lookupCreatorIdentifier } from "@/lib/creator-lookup";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";

  if (!query) {
    return NextResponse.json(
      { error: "Missing identifier query." },
      { status: 400 },
    );
  }

  try {
    const result = await lookupCreatorIdentifier(query);
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Lookup failed.";
    const status = message.toLowerCase().includes("not found") ? 404 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
