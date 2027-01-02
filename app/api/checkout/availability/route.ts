import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { validateSlug } from "@/lib/checkout";
import { Timestamp } from "firebase-admin/firestore";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const result = validateSlug(request.nextUrl.searchParams.get("slug") ?? "");
  if (!result.valid) {
    return NextResponse.json({ available: false, message: result.message }, { status: 400 });
  }

  try {
    const db = getAdminDb();
    const [page, reservation] = await Promise.all([
      db.collection("pages").doc(result.slug).get(),
      db.collection("slugReservations").doc(result.slug).get(),
    ]);

    const reservationData = reservation.data();
    const reservationActive =
      reservation.exists &&
      reservationData?.status !== "released" &&
      reservationData?.expiresAt instanceof Timestamp &&
      reservationData.expiresAt.toMillis() > Date.now();

    return NextResponse.json({
      available: !page.exists && !reservationActive,
      slug: result.slug,
      message: page.exists || reservationActive ? "Este endereço já está ocupado." : "Nome disponível.",
    });
  } catch {
    return NextResponse.json(
      { message: "A verificação está temporariamente indisponível." },
      { status: 503 },
    );
  }
}
