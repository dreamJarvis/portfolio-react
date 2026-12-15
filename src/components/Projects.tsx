import { useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { FiExternalLink } from "react-icons/fi";
import { projectCategories, projects, type ProjectCategory } from "../data/projects";
import Section from "./Section";

export default function Projects() {
	const [filter, setFilter] = useState<ProjectCategory | "all">("all");
	const visible = filter === "all" ? projects : projects.filter((project) => project.category === filter);

	return (
		<Section
			id="projects"
			eyebrow="Projects"
			title="Things I've built"
			lead="A selection of personal projects. The code is on GitHub, and most have a live demo."
			alt>
			<div className="filters" role="group" aria-label="Filter projects by category">
				{projectCategories.map((category) => (
					<button
						key={category.id}
						type="button"
						className="filter"
						aria-pressed={filter === category.id}
						onClick={() => setFilter(category.id)}>
						{category.label}
					</button>
				))}
			</div>

			<ul className="projects">
				{visible.map((project) => (
					<li key={project.title}>
						<article className="project">
							<div className="project__media">
								<img src={project.image} alt="" loading="lazy" decoding="async" />
							</div>
							<div className="project__body">
								<h3 className="project__title">{project.title}</h3>
								<p className="project__desc">{project.description}</p>
								<ul className="tags tags--muted" aria-label="Built with">
									{project.tech.map((tech) => (
										<li key={tech} className="tag">
											{tech}
										</li>
									))}
								</ul>
								<div className="project__links">
									{project.repo && (
										<a className="project__link" href={project.repo} target="_blank" rel="noopener noreferrer">
											<FaGithub aria-hidden="true" /> Code
											<span className="sr-only"> for {project.title} (opens in a new tab)</span>
										</a>
									)}
									{project.live && (
										<a className="project__link" href={project.live} target="_blank" rel="noopener noreferrer">
											<FiExternalLink aria-hidden="true" /> Live demo
											<span className="sr-only"> of {project.title} (opens in a new tab)</span>
										</a>
									)}
								</div>
							</div>
						</article>
					</li>
				))}
			</ul>
		</Section>
	);
}
