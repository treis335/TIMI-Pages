import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebase-admin";
import { isValidTimiUrl, validateSlug } from "@/lib/checkout";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const payload: unknown = await request.json();
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return NextResponse.json({ message: "Pedido inválido." }, { status: 400 });
    }
    body = payload as Record<string, unknown>;
  } catch {
    return NextResponse.json({ message: "Pedido inválido." }, { status: 400 });
  }

  const customerName = typeof body.customerName === "string" ? body.customerName.trim() : "";
  const contactPhone = typeof body.contactPhone === "string" ? body.contactPhone.trim() : "";
  const timiUrl = typeof body.timiUrl === "string" ? body.timiUrl.trim() : "";
  const slugResult = validateSlug(typeof body.slug === "string" ? body.slug : "");

  if (customerName.length < 2 || customerName.length > 80) {
    return NextResponse.json({ message: "Indica o teu nome." }, { status: 400 });
  }
  if (!/^[+0-9() .-]{7,24}$/.test(contactPhone)) {
    return NextResponse.json({ message: "Indica um contacto telefónico válido." }, { status: 400 });
  }
  if (!isValidTimiUrl(timiUrl)) {
    return NextResponse.json({ message: "Indica um link válido da plataforma TIMI." }, { status: 400 });
  }
  if (!slugResult.valid) {
    return NextResponse.json({ message: slugResult.message }, { status: 400 });
  }

  const domain = process.env.APP_DOMAIN?.trim().toLowerCase();
  if (!domain || domain.includes("/") || domain.includes("://")) {
    return NextResponse.json({ message: "O domínio da plataforma ainda não está configurado." }, { status: 503 });
  }

  try {
    const db = getAdminDb();
    const orderId = randomUUID();
    const now = Date.now();
    const expiresAt = Timestamp.fromMillis(now + 30 * 60 * 1000);
    const orderRef = db.collection("orders").doc(orderId);
    const pageRef = db.collection("pages").doc(slugResult.slug);
    const reservationRef = db.collection("slugReservations").doc(slugResult.slug);

    const created = await db.runTransaction(async (transaction) => {
      const [page, reservation] = await Promise.all([
        transaction.get(pageRef),
        transaction.get(reservationRef),
      ]);
      const reservationData = reservation.data();
      const reservationActive =
        reservation.exists &&
        reservationData?.status !== "released" &&
        reservationData?.expiresAt instanceof Timestamp &&
        reservationData.expiresAt.toMillis() > now;

      if (page.exists || reservationActive) return false;

      transaction.create(orderRef, {
        customerName,
        contactPhone,
        timiUrl,
        slug: slugResult.slug,
        hostname: `${slugResult.slug}.${domain}`,
        status: "draft",
        createdAt: FieldValue.serverTimestamp(),
        expiresAt,
      });
      transaction.set(reservationRef, {
        orderId,
        status: "reserved",
        expiresAt,
        createdAt: FieldValue.serverTimestamp(),
      });
      return true;
    });

    if (!created) {
      return NextResponse.json({ message: "Este subdomínio acabou de ser reservado. Escolhe outro." }, { status: 409 });
    }

    return NextResponse.json({
      orderId,
      hostname: `${slugResult.slug}.${domain}`,
      expiresAt: expiresAt.toDate().toISOString(),
      status: "draft",
      testPaymentEnabled: process.env.TEST_PAYMENTS_ENABLED === "true",
      message: "Pedido criado e endereço reservado temporariamente. Ainda não foi efetuado qualquer pagamento.",
    }, { status: 201 });
  } catch {
    return NextResponse.json({ message: "Não foi possível criar o pedido. Tenta novamente mais tarde." }, { status: 503 });
  }
}
