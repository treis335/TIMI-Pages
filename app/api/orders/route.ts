import { NextResponse } from "next/server";
export const runtime = "nodejs";
export async function POST() {
  return NextResponse.json({ error: "O registo por pedido foi desativado. Cria uma conta para começares a gerir a tua landing page." }, { status: 410 });
}
