import { useState } from 'react';
import Image from 'next/image';
import { Urbanist } from 'next/font/google';
import { motion } from 'motion/react';
import { track } from '../../lib/track';
import s from './Home.module.scss';

const urbanist = Urbanist({ subsets: ['latin'], display: 'swap' });
const fonts = { stretch: s.stretch, urbanist: `${urbanist.className} ${s.urbanist}` };

export default function Projects({ title, projects, visit }) {
	const [open, setOpen] = useState(Math.min(1, projects.length - 1));

	return (
		<section id="projets">
			<motion.h2
				className={s.projectsTitle}
				initial={{ opacity: 0, y: 28 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
			>
				{title}
			</motion.h2>
			{projects.map((p, i) => (
				<article
					key={p.title}
					className={s.project}
					data-open={i === open}
					onMouseEnter={() => setOpen(i)}
				>
					<div className={s.media} aria-hidden="true">
						<Image
							src={p.image.src}
							alt={p.image.alt}
							fill
							sizes="100vw"
							style={{ objectFit: 'cover', objectPosition: p.image.focal }}
						/>
					</div>
					{p.url && (
						// Actif seulement quand la rangée est ouverte : un 1er clic (mobile) ouvre, le suivant suit le lien.
						<a
							className={s.visit}
							href={p.url}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={`${p.title} : ${visit}`}
							onClick={() => track('project_click', { project: p.title })}
						>
							<span>{visit} ↗</span>
						</a>
					)}
					<div className={s.caption}>
						<h3>
							<button
								type="button"
								aria-expanded={i === open}
								onClick={() => setOpen(i)}
								onFocus={() => setOpen(i)}
							>
								{p.logo ? (
									<span
										className={s.logo}
										role="img"
										aria-label={p.title}
										style={{ '--logo': `url(${p.logo.src})`, '--ratio': p.logo.ratio }}
									/>
								) : p.wordmark ? (
									<span
										className={`${s.wordmark} ${fonts[p.wordmark.font]}`}
										role="img"
										aria-label={p.title}
									>
										{p.wordmark.text}
									</span>
								) : (
									p.title
								)}
							</button>
						</h3>
						<p>
							{p.sector}
							<br />
							{p.work}
						</p>
					</div>
				</article>
			))}
		</section>
	);
}
