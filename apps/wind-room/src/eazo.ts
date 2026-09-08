export type WindRoomEvent =
  | 'wind_room_enter'
  | 'opening_gust'
  | 'first_chime_touch'
  | 'compose_open'
  | 'arrangement_complete'
  | 'packs_open'
  | 'purchase_result'
  | 'wind_room_exit';

export interface EazoBridge {
  commerce?: {
    getEntitlements(productIds: string[]): Promise<Record<string, boolean>>;
    purchase(productId: string): Promise<{ status: 'purchased' | 'cancelled' | 'failed' }>;
    restore(): Promise<Record<string, boolean>>;
  };
  analytics?: { track(event: WindRoomEvent, properties?: Record<string, string | number | boolean>): void };
  lifecycle?: { onExit(listener: () => void): () => void };
}

declare global {
  interface Window { eazo?: EazoBridge }
}

export function track(event: WindRoomEvent, properties?: Record<string, string | number | boolean>) {
  try { window.eazo?.analytics?.track(event, properties); } catch { /* Optional host analytics must not break play. */ }
}

export function onHostExit(listener: () => void): () => void {
  return window.eazo?.lifecycle?.onExit(listener) ?? (() => undefined);
}

