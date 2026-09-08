export interface GestureStart { x: number; y: number; at: number }
export interface GestureResult { force: number; direction: number; rotate: number }

export const beginGesture = (event: { clientX: number; clientY: number; timeStamp: number }): GestureStart => ({ x: event.clientX, y: event.clientY, at: event.timeStamp });

export function finishGesture(start: GestureStart, event: { clientX: number; clientY: number; timeStamp: number }): GestureResult {
  const dx = event.clientX - start.x;
  const dy = event.clientY - start.y;
  const distance = Math.hypot(dx, dy);
  const elapsed = Math.max(16, event.timeStamp - start.at);
  const velocity = distance / elapsed;
  const force = Math.max(0.16, Math.min(1, distance / 86 + velocity * 0.42));
  const direction = Math.max(-1, Math.min(1, dx / Math.max(18, Math.abs(dx) + Math.abs(dy) * 0.35)));
  return { force, direction, rotate: direction * (7 + force * 12) };
}

