import { useEffect, useState } from "react";

/**
 * Returns the id of the section currently crossing the upper-middle of the
 * viewport, so the nav can highlight where the visitor is.
 * `ids` should be a stable reference.
 */
export function useActiveSection(ids: readonly string[]): string | null {
	const [active, setActive] = useState<string | null>(null);

	useEffect(() => {
		if (typeof IntersectionObserver === "undefined") return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) setActive(entry.target.id);
				}
			},
			// A thin band ~40% down the viewport: whichever section covers it is "active".
			{ rootMargin: "-40% 0px -55% 0px" },
		);

		for (const id of ids) {
			const el = document.getElementById(id);
			if (el) observer.observe(el);
		}
		return () => observer.disconnect();
	}, [ids]);

	return active;
}
