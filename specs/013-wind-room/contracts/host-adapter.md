# Host Adapter Contract: Wind Room

The app reads an optional `window.eazo` host bridge. Absence must never block the free core loop.

```ts
interface WindRoomHost {
  commerce?: {
    getEntitlements(productIds: string[]): Promise<Record<string, boolean>>;
    purchase(productId: string): Promise<{ status: 'purchased' | 'cancelled' | 'failed' }>;
    restore(): Promise<Record<string, boolean>>;
  };
  analytics?: {
    track(event: WindRoomEvent, properties?: Record<string, string | number | boolean>): void;
  };
  lifecycle?: {
    onExit(listener: () => void): () => void;
  };
}
```

Allowed analytics events: `wind_room_enter`, `opening_gust`, `first_chime_touch`, `compose_open`, `arrangement_complete`, `packs_open`, `purchase_result`, `wind_room_exit`.

No raw pointer path, audio recording, identity, contact, precise location, or free-form user text may be sent.
