import { useMemo, useRef } from 'react';
import { useInView } from 'motion/react';
import SplitLines from './SplitLines';
import s from './SplitLines.module.scss';

// Paragraphe qui monte ligne par ligne quand il entre dans l'écran.
export default function RevealLines({ text }) {
	const ref = useRef(null);
	const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
	const words = useMemo(() => text.split(/\s+/).map((w) => ({ text: w })), [text]);

	return (
		<p ref={ref} className={s.text} data-inview={inView}>
			<SplitLines words={words} lineClassName={s.line} stagger={0.12} />
		</p>
	);
}
