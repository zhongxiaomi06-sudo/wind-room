export const PACKS = [
  { id: 'wind-room.moon-garden', name: 'Moon Garden', note: 'Deep iron, jade and night glass' },
  { id: 'wind-room.rain-veranda', name: 'Rain Veranda', note: 'Silver rain and cool ceramic' },
] as const;

export type PurchaseState = 'idle' | 'purchasing' | 'purchased' | 'cancelled' | 'failed' | 'unavailable';

export async function getEntitlements(): Promise<Record<string, boolean>> {
  if (!window.eazo?.commerce) return Object.fromEntries(PACKS.map((pack) => [pack.id, false]));
  try { return await window.eazo.commerce.getEntitlements(PACKS.map((pack) => pack.id)); }
  catch { return Object.fromEntries(PACKS.map((pack) => [pack.id, false])); }
}

export async function purchasePack(productId: string): Promise<PurchaseState> {
  if (!window.eazo?.commerce) return 'unavailable';
  try {
    const result = await window.eazo.commerce.purchase(productId);
    return result.status === 'purchased' ? 'purchased' : result.status;
  } catch { return 'failed'; }
}

export async function restorePacks(): Promise<Record<string, boolean> | null> {
  if (!window.eazo?.commerce) return null;
  try { return await window.eazo.commerce.restore(); } catch { return null; }
}

