export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** Minutos desde el mediodía: así las 00:30 quedan después de las 23:00 de la misma noche. */
export function nightMinutes(hhmm: string): number {
  const m = toMinutes(hhmm);
  return m < 12 * 60 ? m + 24 * 60 : m;
}

/** Orden del programa: por noche y después por hora real de inicio. */
export function bySchedule<T extends { day: number; start: string }>(a: T, b: T): number {
  return a.day - b.day || nightMinutes(a.start) - nightMinutes(b.start);
}
