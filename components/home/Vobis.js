import { useCallback, useRef } from 'react';
import { DESIGN, line } from '../../lib/lettering';
import useWeights from './useWeights';
import { track } from '../../lib/track';
import s from './Home.module.scss';

const { width: W, gap, weight: T } = DESIGN;
const H = 300;
const REST = [DESIGN.vobis];
const OPEN = [DESIGN.vobis.map((v, i) => (i === 1 ? DESIGN.hover.vobisO : v))];
const pct = (v, of) => `${(v / of) * 100}%`;

function layout([weights]) {
	const l = line('VOBIS', weights, { x: 0, y: 0, w: W, h: H }, gap, T);
	const o = l.boxes[1];
	return {
		...l,
		link: {
			left: pct(o.x + T, W),
			top: pct(T, H),
			width: pct(o.w - 2 * T, W),
			height: pct(H - 2 * T, H),
		},
	};
}

const rest = layout(REST);

export default function Vobis({ label, email }) {
	const link = useRef(null);
	const fill = useRef(null);
	const stroke = useRef(null);

	const paint = useCallback((weights) => {
		const l = layout(weights);
		fill.current.setAttribute('d', l.fill);
		stroke.current.setAttribute('d', l.stroke);
		Object.assign(link.current.style, l.link);
	}, []);
	const [to] = useWeights(REST, paint);
	const open = () => to(OPEN);
	const close = () => to(REST);

	return (
		<div className={s.vobis}>
			<svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Vobis">
				<path ref={fill} d={rest.fill} fill="currentColor" />
				<path ref={stroke} d={rest.stroke} fill="none" stroke="currentColor" strokeWidth={T} />
			</svg>
			<a
				ref={link}
				href={`mailto:${email}`}
				style={rest.link}
				onPointerEnter={open}
				onPointerLeave={close}
				onFocus={open}
				onBlur={close}
				onClick={() => track('cta_click', { location: 'home_contact' })}
			>
				{label}
			</a>
		</div>
	);
}
