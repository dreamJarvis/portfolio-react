/** Renders text with **double-asterisk** spans as <strong>. */
export default function RichText({ text }: { text: string }) {
	const parts = text.split(/\*\*(.+?)\*\*/g);
	return (
		<>
			{parts.map((part, index) =>
				index % 2 === 1 ? <strong key={index}>{part}</strong> : part,
			)}
		</>
	);
}
