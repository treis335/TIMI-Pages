import { NextRequest, NextResponse } from "next/server";
import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebase-admin";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (process.env.TEST_PAYMENTS_ENABLED !== "true") {
    return NextResponse.json({ message: "Os pagamentos de teste estão desativados." }, { status: 404 });
  }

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

  const orderId = typeof body.orderId === "string" ? body.orderId.trim() : "";
  if (!/^[0-9a-f-]{36}$/i.test(orderId)) {
    return NextResponse.json({ message: "Código de pedido inválido." }, { status: 400 });
  }

  try {
    const db = getAdminDb();
    const orderRef = db.collection("orders").doc(orderId);

    const result = await db.runTransaction(async (transaction) => {
      const orderSnapshot = await transaction.get(orderRef);
      if (!orderSnapshot.exists) {
        return { error: "Pedido não encontrado.", status: 404 as const };
      }

      const order = orderSnapshot.data()!;
      if (order.status === "paid_test") {
        return {
          success: true,
          slug: String(order.slug),
          hostname: String(order.hostname),
          alreadyProcessed: true,
        };
      }
      if (order.status !== "draft" || typeof order.slug !== "string") {
        return { error: "Este pedido não pode receber um pagamento de teste.", status: 409 as const };
      }

      const reservationRef = db.collection("slugReservations").doc(order.slug);
      const pageRef = db.collection("pages").doc(order.slug);
      const [reservationSnapshot, pageSnapshot] = await Promise.all([
        transaction.get(reservationRef),
        transaction.get(pageRef),
      ]);
      const reservation = reservationSnapshot.data();
      const now = Date.now();
      const reservationValid =
        reservationSnapshot.exists &&
        reservation?.orderId === orderId &&
        reservation?.status === "reserved" &&
        reservation?.expiresAt instanceof Timestamp &&
        reservation.expiresAt.toMillis() > now;

      if (!reservationValid) {
        return { error: "A reserva expirou. Cria um novo pedido para continuar.", status: 409 as const };
      }
      if (pageSnapshot.exists) {
        return { error: "Este endereço já tem uma página associada.", status: 409 as const };
      }

      const paidAt = FieldValue.serverTimestamp();
      transaction.update(orderRef, {
        status: "paid_test",
        paymentMode: "simulation",
        testPayment: true,
        testPaidAt: paidAt,
        updatedAt: paidAt,
      });
      transaction.create(pageRef, {
        orderId,
        customerName: order.customerName,
        contactPhone: order.contactPhone,
        timiUrl: order.timiUrl,
        slug: order.slug,
        hostname: order.hostname,
        status: "test_active",
        isTest: true,
        publishedAt: paidAt,
      });
      transaction.update(reservationRef, {
        status: "claimed",
        claimedAt: paidAt,
      });

      return {
        success: true,
        slug: String(order.slug),
        hostname: String(order.hostname),
        alreadyProcessed: false,
      };
    });

    if ("error" in result) {
      return NextResponse.json({ message: result.error }, { status: result.status });
    }
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ message: "Não foi possível concluir a simulação. Tenta novamente." }, { status: 503 });
  }
}
