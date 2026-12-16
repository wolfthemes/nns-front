import { useCallback, useRef } from 'react';
import Image from 'next/image';
import { DESIGN, line } from '../../lib/lettering';
import useWeights from './useWeights';
import s from './Home.module.scss';

const { width: W, height: H, lineHeight: LH, gap, weight: T } = DESIGN;
const REST = [DESIGN.non, DESIGN.nobis];
const pct = (v, of) => `${(v / of) * 100}%`;

function layout([non, nobis]) {
	const a = line('NON', non, { x: 0, y: 0, w: W, h: LH }, gap, T);
	const b = line('NOBIS', nobis, { x: 0, y: LH + gap, w: W, h: LH }, gap, T);
	const o = a.boxes[1];
	return {
		lines: [a.boxes, b.boxes],
		fill: a.fill + b.fill,
		stroke: a.stroke + b.stroke,
		window: {
			left: pct(o.x + T / 2, W),
			top: pct(T / 2, H),
			width: pct(o.w - T, W),
			height: pct(o.h - T, H),
		},
	};
}

const rest = layout(REST);

export default function HeroLettering({ image }) {
	const win = useRef(null);
	const fill = useRef(null);
	const stroke = useRef(null);

	const paint = useCallback((weights) => {
		const l = layout(weights);
		fill.current.setAttribute('d', l.fill);
		stroke.current.setAttribute('d', l.stroke);
		Object.assign(win.current.style, l.window);
	}, []);
	const [to, cur] = useWeights(REST, paint);

	const move = (e) => {
		if (e.pointerType === 'touch') return;
		const r = e.currentTarget.getBoundingClientRect();
		const x = ((e.clientX - r.left) / r.width) * W;
		const a = ((e.clientY - r.top) / r.height) * H < H / 2 ? 0 : 1;
		const i = layout(cur.current ?? REST).lines[a].findIndex((b) => x >= b.x && x <= b.x + b.w);
		if (i < 0) return;
		const next = REST.map((l) => [...l]);
		next[a] = REST[a].map((v, n) =>
			a === 0 ? (n === i ? DESIGN.hover.non : 1) : n === i ? DESIGN.hover.nobis : v
		);
		to(next);
	};

	return (
		<div className={s.lettering} onPointerMove={move} onPointerLeave={() => to(REST)}>
			<div ref={win} className={s.window} style={rest.window}>
				<Image
					src={image.src}
					alt={image.alt}
					fill
					priority
					sizes="60vw"
					style={{ objectFit: 'cover', objectPosition: image.focal }}
				/>
			</div>
			<svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Non Nobis">
				<path ref={fill} d={rest.fill} fill="currentColor" />
				<path ref={stroke} d={rest.stroke} fill="none" stroke="currentColor" strokeWidth={T} />
			</svg>
		</div>
	);
}
