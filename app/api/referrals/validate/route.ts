import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({ error: "A validação de referências não faz parte da TIMI Pages." }, { status: 410, headers: { "Cache-Control": "no-store" } });
}
