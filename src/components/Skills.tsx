import { skillGroups } from "../data/skills";
import Section from "./Section";

export default function Skills() {
	return (
		<Section id="skills" eyebrow="Skills" title="Tools I work with">
			<div className="skills">
				{skillGroups.map(({ title, icon: Icon, skills }) => (
					<article key={title} className="skill-group">
						<h3 className="skill-group__title">
							<span className="skill-group__icon" aria-hidden="true">
								<Icon />
							</span>
							{title}
						</h3>
						<ul className="chips">
							{skills.map((skill) => (
								<li key={skill} className="chip">
									{skill}
								</li>
							))}
						</ul>
					</article>
				))}
			</div>
		</Section>
	);
}
