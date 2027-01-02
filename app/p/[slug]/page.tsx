import { notFound } from "next/navigation";
import { getAdminDb } from "@/lib/firebase-admin";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type PageRecord = {
  customerName?: string;
  timiUrl?: string;
  slug?: string;
  status?: string;
  isTest?: boolean;
};

export default async function PersonalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!/^[a-z0-9](?:[a-z0-9-]{1,28}[a-z0-9])$/.test(slug)) notFound();

  let profile: PageRecord | undefined;
  try {
    const snapshot = await getAdminDb().collection("pages").doc(slug).get();
    if (!snapshot.exists) notFound();
    profile = snapshot.data() as PageRecord;
  } catch {
    notFound();
  }

  if (!profile || profile.status !== "test_active" || profile.isTest !== true) notFound();

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, background: "#080d0c", color: "#f2f6f3", fontFamily: "Arial, sans-serif" }}>
      <section style={{ width: "min(520px, 100%)", textAlign: "center", padding: 32, border: "1px solid #304237", borderRadius: 18, background: "#101816" }}>
        <div style={{ color: "#a8f36b", fontWeight: 800, letterSpacing: 2, fontSize: 13 }}>TIMI PAGES</div>
        <h1 style={{ fontSize: 38, margin: "24px 0 12px" }}>{profile.customerName || "Página pessoal"}</h1>
        <p style={{ color: "#9aa9a1", lineHeight: 1.7 }}>Conhece a minha página pessoal e descobre mais sobre a TIMI.</p>
        <a href={profile.timiUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: 18, padding: "14px 22px", borderRadius: 9, background: "#a8f36b", color: "#10170e", fontWeight: 800, textDecoration: "none" }}>Conhecer a TIMI</a>
        <p style={{ marginTop: 30, color: "#e5bd70", fontSize: 11, letterSpacing: 1.5, fontWeight: 800 }}>PÁGINA DE TESTE — PAGAMENTO FICTÍCIO</p>
      </section>
    </main>
  );
}
