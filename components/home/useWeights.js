import { useCallback, useEffect, useRef } from 'react';

// Interpole des poids de lettres et appelle paint(poids) à chaque image, sans state React.
// paint doit être stable (défini hors composant ou via useCallback).
export default function useWeights(rest, paint) {
	const cur = useRef(null);
	const goal = useRef(null);
	const raf = useRef(0);

	useEffect(() => () => cancelAnimationFrame(raf.current), []);

	const to = useCallback(
		(next) => {
			cur.current ??= rest.map((l) => [...l]);
			goal.current = next;
			if (raf.current) return;
			const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
			const step = () => {
				let moving = false;
				cur.current.forEach((l, a) =>
					l.forEach((v, b) => {
						const d = goal.current[a][b] - v;
						if (still || Math.abs(d) < 0.002) l[b] = goal.current[a][b];
						else {
							l[b] = v + d * 0.11;
							moving = true;
						}
					})
				);
				paint(cur.current);
				raf.current = moving ? requestAnimationFrame(step) : 0;
			};
			raf.current = requestAnimationFrame(step);
		},
		[rest, paint]
	);

	return [to, cur];
}
