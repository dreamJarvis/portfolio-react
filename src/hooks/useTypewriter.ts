import { useEffect, useState } from "react";

interface TypewriterOptions {
	/** When false, the first word is shown statically (e.g. for reduced motion). */
	enabled?: boolean;
	typeMs?: number;
	deleteMs?: number;
	holdMs?: number;
}

/**
 * Types each word, holds it, deletes it, then moves to the next, forever.
 * `words` should be a stable reference (e.g. a module-level constant).
 */
export function useTypewriter(
	words: readonly string[],
	{ enabled = true, typeMs = 70, deleteMs = 35, holdMs = 1800 }: TypewriterOptions = {},
): string {
	const [text, setText] = useState("");

	useEffect(() => {
		if (!enabled || words.length === 0) return;

		let wordIndex = 0;
		let length = 0;
		let deleting = false;
		let timer: ReturnType<typeof setTimeout>;

		const tick = () => {
			const word = words[wordIndex % words.length];
			length += deleting ? -1 : 1;
			setText(word.slice(0, length));

			let delay = deleting ? deleteMs : typeMs;
			if (!deleting && length === word.length) {
				deleting = true;
				delay = holdMs;
			} else if (deleting && length === 0) {
				deleting = false;
				wordIndex += 1;
				delay = 400;
			}
			timer = setTimeout(tick, delay);
		};

		timer = setTimeout(tick, 600);
		return () => clearTimeout(timer);
	}, [words, enabled, typeMs, deleteMs, holdMs]);

	return enabled ? text : (words[0] ?? "");
}
