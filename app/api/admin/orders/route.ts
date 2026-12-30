import { NextResponse } from "next/server";
import { isAdminRequest } from "../../../../lib/admin";
export const runtime = "nodejs";
export async function GET(request: Request) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Sessão de administração inválida." }, { status: 401 });
  return NextResponse.json({ error: "A gestão de pedidos e ativações foi desativada." }, { status: 410 });
}
export async function POST(request: Request) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Sessão de administração inválida." }, { status: 401 });
  return NextResponse.json({ error: "A ativação manual de páginas foi desativada." }, { status: 410 });
}
