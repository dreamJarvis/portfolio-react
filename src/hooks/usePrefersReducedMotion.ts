import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function getMediaQuery(): MediaQueryList | null {
	return typeof window !== "undefined" && typeof window.matchMedia === "function"
		? window.matchMedia(QUERY)
		: null;
}

function subscribe(onChange: () => void) {
	const mql = getMediaQuery();
	mql?.addEventListener("change", onChange);
	return () => mql?.removeEventListener("change", onChange);
}

/** True when the visitor has asked their OS to minimise animations. */
export function usePrefersReducedMotion(): boolean {
	return useSyncExternalStore(
		subscribe,
		() => getMediaQuery()?.matches ?? false,
		() => false,
	);
}
