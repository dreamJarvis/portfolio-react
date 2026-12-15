import type { ReactNode } from "react";

interface SectionProps {
	id: string;
	eyebrow: string;
	title: string;
	lead?: string;
	/** Use the slightly raised background, to alternate with neighbouring sections. */
	alt?: boolean;
	children: ReactNode;
}

export default function Section({ id, eyebrow, title, lead, alt = false, children }: SectionProps) {
	const headingId = `${id}-title`;
	return (
		<section id={id} className={alt ? "section section--alt" : "section"} aria-labelledby={headingId}>
			<div className="container">
				<header className="section__header">
					<p className="section__eyebrow">{eyebrow}</p>
					<h2 id={headingId} className="section__title">
						{title}
					</h2>
					{lead && <p className="section__lead">{lead}</p>}
				</header>
				{children}
			</div>
		</section>
	);
}
