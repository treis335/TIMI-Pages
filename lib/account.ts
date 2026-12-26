type AuthUser = { id: string; email?: string; email_confirmed_at?: string | null };

const PROFILE_SELECT = "id,order_id,slug,name,bio,whatsapp,city,photo_url,website_theme,website_layout,headline,about_title,about_text,cta_label,contact_text,active,expires_at,owner_user_id";

function serviceConfig() {
  const url = process.env.TIMI_SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("A ligação segura à base de dados não está configurada.");
  return { url, key };
}

async function rest(path: string, init: RequestInit = {}) {
  const { url, key } = serviceConfig();
  const response = await fetch(`${url}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Não foi possível consultar a conta.");
  return response.status === 204 ? [] : response.json();
}

export async function getOrClaimProfile(user: AuthUser) {
  const email = user.email?.trim().toLowerCase();
  if (!email || !user.email_confirmed_at) return null;

  const ownedQuery = new URLSearchParams({
    select: PROFILE_SELECT,
    owner_user_id: `eq.${user.id}`,
    limit: "1",
  });
  const owned = await rest(`timi_profiles?${ownedQuery}`) as Record<string, unknown>[];
  if (owned[0]) return owned[0];

  const claimQuery = new URLSearchParams({
    select: `${PROFILE_SELECT},timi_orders!inner(email,status)`,
    "timi_orders.email": `eq.${email}`,
    "timi_orders.status": "eq.active",
    active: "eq.true",
    expires_at: `gt.${new Date().toISOString()}`,
    limit: "2",
  });
  const candidates = await rest(`timi_profiles?${claimQuery}`) as Record<string, unknown>[];
  if (candidates.length !== 1) return null;

  const candidate = candidates[0];
  const existingOwner = candidate.owner_user_id;
  if (existingOwner && existingOwner !== user.id) return null;

  if (!existingOwner) {
    const updateQuery = new URLSearchParams({
      id: `eq.${String(candidate.id)}`,
      owner_user_id: "is.null",
      select: PROFILE_SELECT,
    });
    const updated = await rest(`timi_profiles?${updateQuery}`, {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({ owner_user_id: user.id }),
    }) as Record<string, unknown>[];
    if (updated[0]) return updated[0];

    const retryQuery = new URLSearchParams({
      select: PROFILE_SELECT,
      id: `eq.${String(candidate.id)}`,
      owner_user_id: `eq.${user.id}`,
      limit: "1",
    });
    const retry = await rest(`timi_profiles?${retryQuery}`) as Record<string, unknown>[];
    return retry[0] || null;
  }

  return candidate;
}

export async function getReferralStats(orderId: string) {
  const rewardQuery = new URLSearchParams({
    select: "amount_cents,status,level",
    referrer_order_id: `eq.${orderId}`,
    limit: "500",
  });
  const rewards = await rest(`timi_referral_rewards?${rewardQuery}`) as { amount_cents: number; status: string; level: number }[];

  const referralQuery = new URLSearchParams({
    select: "id,status",
    referred_by_order_id: `eq.${orderId}`,
    limit: "500",
  });
  const referrals = await rest(`timi_orders?${referralQuery}`) as { id: string; status: string }[];

  const sum = (status: string, level?: number) => rewards
    .filter((reward) => reward.status === status && (level === undefined || reward.level === level))
    .reduce((total, reward) => total + Number(reward.amount_cents || 0), 0);

  return {
    directReferrals: referrals.length,
    pendingCents: sum("pending"),
    availableCents: sum("available"),
    paidCents: sum("paid"),
    level1PendingCents: sum("pending", 1),
    level1AvailableCents: sum("available", 1),
    level2PendingCents: sum("pending", 2),
    level2AvailableCents: sum("available", 2),
  };
}
