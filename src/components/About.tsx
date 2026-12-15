import { FiAward, FiBookOpen } from "react-icons/fi";
import profilePhoto from "../assets/Images/profile.jpg";
import { about, profile } from "../data/profile";
import Section from "./Section";

export default function About() {
	const { education, publication } = about;

	return (
		<Section id="about" eyebrow="About" title="A bit about me">
			<div className="about">
				<figure className="about__photo">
					<img
						src={profilePhoto}
						alt={`Portrait of ${profile.name}`}
						width={640}
						height={800}
						loading="lazy"
						decoding="async"
					/>
				</figure>

				<div className="about__body">
					{about.paragraphs.map((paragraph) => (
						<p key={paragraph.slice(0, 32)} className="about__text">
							{paragraph}
						</p>
					))}

					<dl className="facts">
						{about.facts.map((fact) => (
							<div key={fact.label} className="fact">
								<dt className="fact__label">{fact.label}</dt>
								<dd className="fact__value">{fact.value}</dd>
							</div>
						))}
					</dl>

					<div className="credentials">
						<article className="credential">
							<span className="credential__icon" aria-hidden="true">
								<FiAward />
							</span>
							<div>
								<p className="credential__label">Education</p>
								<h3 className="credential__title">{education.degree}</h3>
								<p className="credential__meta">{education.school}</p>
								<p className="credential__meta">{education.period}</p>
							</div>
						</article>
						<article className="credential">
							<span className="credential__icon" aria-hidden="true">
								<FiBookOpen />
							</span>
							<div>
								<p className="credential__label">White paper</p>
								<h3 className="credential__title">“{publication.title}”</h3>
								<p className="credential__meta">
									{publication.venue}, {publication.year}
								</p>
							</div>
						</article>
					</div>
				</div>
			</div>
		</Section>
	);
}
