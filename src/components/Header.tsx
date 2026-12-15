import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { profile } from "../data/profile";
import { useActiveSection } from "../hooks/useActiveSection";

const NAV_ITEMS = [
	{ id: "about", label: "About" },
	{ id: "experience", label: "Experience" },
	{ id: "skills", label: "Skills" },
	{ id: "projects", label: "Projects" },
	{ id: "contact", label: "Contact" },
];

// "home" is observed too, so no nav item stays highlighted when back at the top.
const OBSERVED_SECTIONS = ["home", ...NAV_ITEMS.map((item) => item.id)];

export default function Header() {
	const [menuOpen, setMenuOpen] = useState(false);
	const activeSection = useActiveSection(OBSERVED_SECTIONS);
	const headerRef = useRef<HTMLElement>(null);
	const toggleRef = useRef<HTMLButtonElement>(null);

	// While the mobile menu is open: close it on Escape, on a tap outside the
	// header, or when the window grows past the mobile breakpoint.
	useEffect(() => {
		if (!menuOpen) return;

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setMenuOpen(false);
				toggleRef.current?.focus();
			}
		};
		const onPointerDown = (event: PointerEvent) => {
			if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
		};
		const desktop = window.matchMedia?.("(min-width: 768px)");
		const onBreakpoint = (event: MediaQueryListEvent) => {
			if (event.matches) setMenuOpen(false);
		};

		document.addEventListener("keydown", onKeyDown);
		document.addEventListener("pointerdown", onPointerDown);
		desktop?.addEventListener("change", onBreakpoint);
		return () => {
			document.removeEventListener("keydown", onKeyDown);
			document.removeEventListener("pointerdown", onPointerDown);
			desktop?.removeEventListener("change", onBreakpoint);
		};
	}, [menuOpen]);

	const closeMenu = () => setMenuOpen(false);

	return (
		<header className="site-header" ref={headerRef}>
			<div className="container site-header__inner">
				<a href="#home" className="brand" onClick={closeMenu}>
					<span className="brand__mark" aria-hidden="true">
						{profile.initials}
					</span>
					<span className="brand__name">{profile.name}</span>
				</a>

				<button
					ref={toggleRef}
					type="button"
					className="nav-toggle"
					aria-expanded={menuOpen}
					aria-controls="site-nav"
					aria-label={menuOpen ? "Close menu" : "Open menu"}
					onClick={() => setMenuOpen((open) => !open)}>
					{menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
				</button>

				<nav id="site-nav" className="nav" data-open={menuOpen} aria-label="Primary">
					<ul className="nav__list">
						{NAV_ITEMS.map((item) => (
							<li key={item.id}>
								<a
									href={`#${item.id}`}
									className="nav__link"
									aria-current={activeSection === item.id ? "true" : undefined}
									onClick={closeMenu}>
									{item.label}
								</a>
							</li>
						))}
					</ul>
				</nav>
			</div>
		</header>
	);
}
