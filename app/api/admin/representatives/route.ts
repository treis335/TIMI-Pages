import { NextResponse } from "next/server";
export async function GET() { return NextResponse.json({ error: "A gestão de representantes deixou de fazer parte da TIMI Pages." }, { status: 410 }); }
