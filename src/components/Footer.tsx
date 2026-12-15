import { FiArrowUp } from "react-icons/fi";
import { profile } from "../data/profile";

export default function Footer() {
	return (
		<footer className="site-footer">
			<div className="container site-footer__inner">
				<p>
					© {new Date().getFullYear()} {profile.name}. Built with React and TypeScript.
				</p>
				<a href="#home" className="back-to-top">
					<FiArrowUp aria-hidden="true" /> Back to top
				</a>
			</div>
		</footer>
	);
}
