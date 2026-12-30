import { NextResponse } from "next/server";
import { isAdminRequest, sameOrigin } from "../../../../lib/admin";

export async function GET(request: Request) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Sessão de administração inválida." }, { status: 401 });
  return NextResponse.json({ error: "A associação manual de contas foi desativada. Cada utilizador gere a sua própria página." }, { status: 410 });
}

export async function PATCH(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Pedido não autorizado." }, { status: 403 });
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Sessão de administração inválida." }, { status: 401 });
  return NextResponse.json({ error: "A associação manual de contas foi desativada." }, { status: 410 });
}
