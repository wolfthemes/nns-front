/**
 * Lettrage paramétrique Non Nobis.
 * Chaque lettre accepte n'importe quelle largeur ; la graisse (t) reste constante.
 * Couvre N, O, B, I, S, V : NON, NOBIS, VOBIS.
 * Fonctions pures, sans dépendance : utilisables côté serveur et dans une timeline GSAP.
 */
export type Letter = 'N' | 'O' | 'B' | 'I' | 'S' | 'V';
export interface Box { x: number; y: number; w: number; h: number }
export interface Shape {
  /** À mettre dans <path d fill>. */
  fill: string;
  /** À mettre dans <path d fill="none" stroke strokeWidth={t}>. */
  stroke: string;
}
export interface Line extends Shape { boxes: Box[] }

/** Cotes de la maquette (viewBox de 1376 de large). */
export const DESIGN = {
  width: 1376, height: 620, lineHeight: 299, gap: 22, weight: 58,
  non: [1, 2.5, 1],
  nobis: [1, 1.12, 0.95, 1, 1],
  vobis: [1.1, 2.3, 0.95, 1, 0.95],
  /** Poids de la lettre survolée. */
  hover: { non: 2.5, nobis: 2.6, vobisO: 2.9 },
} as const;

const f = (n: number) => Math.round(n * 100) / 100;
const bar = (x: number, y: number, w: number, h: number) =>
  `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}z`;

/** Anneau arrondi : le O. `radius` est le rayon au centre du trait (par défaut, un stade complet). */
export function ring({ x, y, w, h }: Box, t: number, radius?: number): string {
  const a = x + t / 2, b = y + t / 2, W = w - t, H = h - t;
  const r = f(Math.max(0.1, Math.min(radius ?? H / 2, H / 2, W / 2)));
  const arc = (ex: number, ey: number) => `A${r} ${r} 0 0 1 ${f(ex)} ${f(ey)}`;
  return `M${f(a + r)} ${f(b)}H${f(a + W - r)}${arc(a + W, b + r)}V${f(b + H - r)}${arc(a + W - r, b + H)}`
    + `H${f(a + r)}${arc(a, b + H - r)}V${f(b + r)}${arc(a + r, b)}Z`;
}

export function glyph(letter: Letter, { x, y, w, h }: Box, t: number): Shape {
  const half = t / 2, r = (h - t) / 4, right = x + w;
  const arc = (sweep: 0 | 1) => `a${f(r)} ${f(r)} 0 0 ${sweep} 0 ${f(2 * r)}`;
  switch (letter) {
    case 'I':
      return { fill: bar(x, y, w, h), stroke: '' };
    case 'N': {
      const d = Math.min(w * 0.5, (t * Math.hypot(h, w)) / h);
      return {
        fill: bar(x, y, t, h) + bar(right - t, y, t, h)
          + `M${f(x)} ${f(y)}h${f(d)}L${f(right)} ${f(y + h)}h${f(-d)}z`,
        stroke: '',
      };
    }
    case 'V': {
      const d = t * 1.16, b = d * 0.55, mid = x + w / 2;
      const k = ((w / 2 - d) * h) / (w / 2 - b);
      return {
        fill: `M${f(x)} ${f(y)}h${f(d)}L${f(mid)} ${f(y + k)}L${f(right - d)} ${f(y)}h${f(d)}`
          + `L${f(mid + b)} ${f(y + h)}h${f(-2 * b)}z`,
        stroke: '',
      };
    }
    case 'O':
      return { fill: '', stroke: ring({ x, y, w, h }, t) };
    case 'B':
      return {
        fill: bar(x, y, t, h),
        stroke: `M${f(x)} ${f(y + half)}H${f(right - half - r)}${arc(1)}H${f(x + half)}`
          + `M${f(right - half - r)} ${f(y + h / 2)}${arc(1)}H${f(x + half)}`,
      };
    case 'S': {
      const trim = (t * 6) / 58;
      return {
        fill: '',
        stroke: `M${f(right - trim)} ${f(y + half)}H${f(x + half + r)}${arc(0)}`
          + `H${f(right - half - r)}${arc(1)}H${f(x + trim)}`,
      };
    }
  }
}

/** Compose un mot justifié sur `box.w`. Les poids répartissent la largeur ; le I garde la largeur t. */
export function line(word: string, weights: readonly number[], box: Box, gap: number, t: number): Line {
  const letters = [...word] as Letter[];
  const fixed = letters.filter((l) => l === 'I').length * t;
  const sum = weights.reduce((acc, v, i) => acc + (letters[i] === 'I' ? 0 : v), 0);
  const unit = (box.w - gap * (letters.length - 1) - fixed) / sum;
  let x = box.x, fill = '', stroke = '';
  const boxes: Box[] = [];
  letters.forEach((l, i) => {
    const b = { x, y: box.y, w: l === 'I' ? t : weights[i] * unit, h: box.h };
    const s = glyph(l, b, t);
    fill += s.fill; stroke += s.stroke;
    boxes.push(b); x += b.w + gap;
  });
  return { fill, stroke, boxes };
}

export interface OpeningFrame extends Shape {
  /** Fenêtre de l'image, en px dans le viewport, avec son rayon. */
  window: Box & { radius: number };
  strokeWidth: number;
}

/**
 * Ouverture du O au scroll. p va de 0 (hero au repos) à 1 (projet plein écran).
 * Tout est en px du viewport. `top` est le haut du lettrage au repos (hauteur du header).
 */
export function openingFrame(p: number, vw: number, vh: number, { margin = 32, top = 96 } = {}): OpeningFrame {
  const q = Math.max(0, Math.min(1, p));
  const s = (vw - 2 * margin) / DESIGN.width;
  const t = DESIGN.weight * s, g = DESIGN.gap * s, lh = DESIGN.lineHeight * s, width = DESIGN.width * s;
  const mix = (a: number, b: number) => a + (b - a) * q;
  const [n1, o, n2] = line('NON', DESIGN.non, { x: margin, y: top, w: width, h: lh }, g, t).boxes;
  const O = { x: mix(o.x, -t), y: mix(o.y, -t), w: mix(o.w, vw + 2 * t), h: mix(o.h, vh + 2 * t) };
  // Le stade ne devient rectangle que sur les 45 derniers pour cent.
  const radius = ((O.h - t) / 2) * (1 - Math.max(0, (q - 0.55) / 0.45));
  const ny = O.y + (O.h - lh) / 2;
  const left = glyph('N', { x: O.x - g - n1.w, y: ny, w: n1.w, h: lh }, t);
  const right = glyph('N', { x: O.x + O.w + g, y: ny, w: n2.w, h: lh }, t);
  const low = line('NOBIS', DESIGN.nobis, { x: margin, y: O.y + O.h + g, w: width, h: lh }, g, t);
  return {
    fill: left.fill + right.fill + low.fill,
    stroke: ring(O, t, radius) + low.stroke,
    strokeWidth: t,
    window: { x: O.x + t / 2, y: O.y + t / 2, w: O.w - t, h: O.h - t, radius },
  };
}
