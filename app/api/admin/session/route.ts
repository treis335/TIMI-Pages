import { NextResponse } from "next/server";
import { adminCookie, sameOrigin, verifyAdminPassword } from "../../../../lib/admin";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Pedido não autorizado." }, { status: 403 });
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return NextResponse.json({ error: "Formato inválido." }, { status: 415 });
  }
  try {
    const body = await request.json() as { password?: unknown };
    if (!verifyAdminPassword(body.password)) {
      return NextResponse.json({ error: "Palavra-passe incorreta." }, { status: 401 });
    }
    return NextResponse.json({ ok: true }, {
      headers: { "Set-Cookie": adminCookie("set"), "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Pedido não autorizado." }, { status: 403 });
  return NextResponse.json({ ok: true }, {
    headers: { "Set-Cookie": adminCookie("clear"), "Cache-Control": "no-store" },
  });
}
