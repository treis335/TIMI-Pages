import { NextResponse } from "next/server";
export async function GET() { return NextResponse.json({ error: "As estatísticas de encomendas e comissões deixou de fazer parte da TIMI Pages." }, { status: 410 }); }
