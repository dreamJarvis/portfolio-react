import { experience } from "../data/experience";
import RichText from "./RichText";
import Section from "./Section";

export default function Experience() {
	return (
		<Section
			id="experience"
			eyebrow="Experience"
			title="Where I've worked"
			lead="4 years of building products end to end, most recently claims platforms for insurers."
			alt>
			<ol className="timeline">
				{experience.map((role) => (
					<li
						key={`${role.company}-${role.start}`}
						className={role.current ? "timeline__item timeline__item--current" : "timeline__item"}>
						<article className="role">
							<header className="role__header">
								<div>
									<h3 className="role__title">{role.title}</h3>
									<p className="role__company">
										{role.company}
										{role.companyDetail && (
											<span className="role__company-detail"> ({role.companyDetail})</span>
										)}
									</p>
								</div>
								<p className="role__period">
									{role.current && <span className="badge">Current</span>}
									<span>
										{role.start} – {role.end}
									</span>
								</p>
							</header>

							<ul className="role__points">
								{role.highlights.map((highlight) => (
									<li key={highlight}>
										<RichText text={highlight} />
									</li>
								))}
							</ul>

							{role.tags.length > 0 && (
								<ul className="tags" aria-label={`Technologies used at ${role.company}`}>
									{role.tags.map((tag) => (
										<li key={tag} className="tag">
											{tag}
										</li>
									))}
								</ul>
							)}
						</article>
					</li>
				))}
			</ol>
		</Section>
	);
}
