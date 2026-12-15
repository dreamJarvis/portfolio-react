import { socialLinks } from "../data/profile";

export default function SocialLinks({ className }: { className?: string }) {
	return (
		<ul className={className ? `socials ${className}` : "socials"}>
			{socialLinks.map(({ label, href, icon: Icon }) => {
				const external = href.startsWith("http");
				return (
					<li key={label}>
						<a
							className="social-link"
							href={href}
							aria-label={external ? `${label} (opens in a new tab)` : label}
							title={label}
							{...(external && { target: "_blank", rel: "noopener noreferrer" })}>
							<Icon aria-hidden="true" />
						</a>
					</li>
				);
			})}
		</ul>
	);
}
