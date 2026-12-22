import type { Artist } from "@/content/types";
import { archPath, seededRandom } from "@/lib/random";

/**
 * Arte generativo del artista: arcos (el "umbral") iluminados con su color, más un motivo
 * según la disciplina. Determinista a partir del slug, así el server y el cliente dibujan
 * lo mismo y no hace falta ninguna foto.
 */
export function ArtistArt({
  artist,
  className = "",
  decorative = false,
}: {
  artist: Pick<Artist, "slug" | "color" | "discipline" | "name">;
  className?: string;
  /** En una tarjeta que ya nombra al artista, el arte no se anuncia. */
  decorative?: boolean;
}) {
  const rand = seededRandom(artist.slug);
  const W = 400;
  const H = 500;
  const id = `art-${artist.slug}`;
  const c = artist.color;

  const archW = 150 + rand() * 90;
  const archH = 250 + rand() * 90;
  const ax = (W - archW) / 2 + (rand() - 0.5) * 60;
  const ay = 70 + rand() * 50;
  const rings = 3 + Math.floor(rand() * 4);
  const gap = 14 + rand() * 16;
  const floor = ay + archH;

  let motif: React.ReactNode = null;
  if (artist.discipline === "music") {
    const bars = 26;
    motif = Array.from({ length: bars }, (_, i) => {
      const h = 8 + Math.abs(Math.sin(i * (0.4 + rand() * 0.3))) * (30 + rand() * 50);
      return (
        <rect
          key={i}
          x={20 + i * ((W - 40) / bars)}
          y={H - 28 - h}
          width={(W - 40) / bars - 4}
          height={h}
          fill={c}
          opacity={0.25 + rand() * 0.5}
        />
      );
    });
  } else if (artist.discipline === "light") {
    const rays = 9;
    motif = Array.from({ length: rays }, (_, i) => {
      const t = (i / (rays - 1) - 0.5) * 1.6;
      return (
        <line
          key={i}
          x1={ax + archW / 2}
          y1={floor}
          x2={W / 2 + Math.sin(t) * W}
          y2={H + 40}
          stroke={c}
          strokeWidth={1 + rand() * 2}
          opacity={0.35}
        />
      );
    });
  } else if (artist.discipline === "installation") {
    const cols = 12;
    motif = Array.from({ length: cols * 4 }, (_, i) => (
      <circle
        key={i}
        cx={22 + (i % cols) * ((W - 44) / (cols - 1))}
        cy={H - 90 + Math.floor(i / cols) * 20}
        r={1.5 + rand() * 2.5}
        fill={c}
        opacity={0.3 + rand() * 0.6}
      />
    ));
  } else {
    motif = Array.from({ length: 5 }, (_, i) => (
      <circle
        key={i}
        cx={W / 2 + (rand() - 0.5) * 120}
        cy={H - 70}
        r={20 + i * 18}
        fill="none"
        stroke={c}
        strokeWidth={1.2}
        opacity={0.5 - i * 0.08}
      />
    ));
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": `Generative artwork for ${artist.name}` })}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={`${id}-glow`} cx={(ax + archW / 2) / W} cy={(ay + archH * 0.6) / H} r="0.7">
          <stop offset="0" stopColor={c} stopOpacity="0.55" />
          <stop offset="0.5" stopColor={c} stopOpacity="0.08" />
          <stop offset="1" stopColor={c} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-door`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c} stopOpacity="0.95" />
          <stop offset="1" stopColor={c} stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="#14120f" />
      <rect width={W} height={H} fill={`url(#${id}-glow)`} />
      {Array.from({ length: rings }, (_, i) => {
        const k = rings - i;
        return (
          <path
            key={i}
            d={archPath(ax - k * gap, ay - k * gap, archW + k * gap * 2, archH + k * gap)}
            fill="none"
            stroke={c}
            strokeWidth={1}
            opacity={0.15 + (i / rings) * 0.45}
          />
        );
      })}
      <path d={archPath(ax, ay, archW, archH)} fill={`url(#${id}-door)`} />
      <line x1="0" y1={floor} x2={W} y2={floor} stroke={c} strokeOpacity="0.4" />
      {motif}
    </svg>
  );
}
