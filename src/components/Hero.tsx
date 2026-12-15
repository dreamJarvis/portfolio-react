import { FiArrowRight, FiMapPin } from "react-icons/fi";
import { profile } from "../data/profile";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useTypewriter } from "../hooks/useTypewriter";
import ParticleField from "./ParticleField";
import SocialLinks from "./SocialLinks";

export default function Hero() {
	const reducedMotion = usePrefersReducedMotion();
	const typed = useTypewriter(profile.focusAreas, { enabled: !reducedMotion });

	return (
		<section id="home" className="hero" aria-labelledby="hero-title">
			<ParticleField />
			<div className="container">
				<div className="hero__content">
					<p className="hero__greeting">Hi, my name is</p>
					<h1 id="hero-title" className="hero__title">
						{profile.name}
						<span className="hero__title-dot" aria-hidden="true">
							.
						</span>
					</h1>
					<p className="hero__role">{profile.title}</p>

					<p className="hero__typed">
						<span className="sr-only">I build {profile.focusAreas.join(" ")}</span>
						<span aria-hidden="true">
							I build <span className="hero__typed-text">{typed}</span>
							<span className="cursor" />
						</span>
					</p>

					<p className="hero__summary">{profile.summary}</p>

					<div className="hero__actions">
						<a href="#contact" className="btn btn--primary">
							Get in touch <FiArrowRight aria-hidden="true" />
						</a>
						<a href="#experience" className="btn btn--ghost">
							View experience
						</a>
					</div>

					<div className="hero__meta">
						<SocialLinks />
						<ul className="hero__facts">
							<li>
								<span className="status-dot" aria-hidden="true" />
								{profile.currentRole}
							</li>
							<li>
								<FiMapPin aria-hidden="true" />
								{profile.location}
							</li>
						</ul>
					</div>
				</div>
			</div>
		</section>
	);
}
