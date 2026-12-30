import { NextResponse } from "next/server";
export async function GET() { return NextResponse.json({ error: "As publicações internas deixou de fazer parte da TIMI Pages." }, { status: 410 }); }
