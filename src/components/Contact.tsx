import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { FiAlertCircle, FiCheckCircle, FiLoader, FiMail, FiMapPin, FiSend } from "react-icons/fi";
import { CONTACT_EMAIL, profile } from "../data/profile";
import { sendEnquiry, validateEnquiry, type Enquiry, type EnquiryErrors } from "../lib/contact";
import Section from "./Section";
import SocialLinks from "./SocialLinks";

type Status = "idle" | "sending" | "sent" | "failed";

const EMPTY_ENQUIRY: Enquiry = { name: "", email: "", message: "" };
const FIELD_ORDER: (keyof Enquiry)[] = ["name", "email", "message"];

interface FieldProps {
	id: string;
	label: string;
	error?: string;
	children: ReactNode;
}

function Field({ id, label, error, children }: FieldProps) {
	return (
		<div className="field">
			<label className="field__label" htmlFor={id}>
				{label}
			</label>
			{children}
			{error && (
				<p id={`${id}-error`} className="field__error">
					{error}
				</p>
			)}
		</div>
	);
}

export default function Contact() {
	const [values, setValues] = useState<Enquiry>(EMPTY_ENQUIRY);
	const [errors, setErrors] = useState<EnquiryErrors>({});
	const [status, setStatus] = useState<Status>("idle");

	const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const field = event.target.name as keyof Enquiry;
		const next = { ...values, [field]: event.target.value };
		setValues(next);
		// Once a field has shown an error, re-check it as the visitor fixes it.
		if (errors[field]) setErrors((prev) => ({ ...prev, [field]: validateEnquiry(next)[field] }));
		if (status === "sent" || status === "failed") setStatus("idle");
	};

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (status === "sending") return;
		const form = event.currentTarget;

		const found = validateEnquiry(values);
		setErrors(found);
		const firstInvalid = FIELD_ORDER.find((field) => found[field]);
		if (firstInvalid) {
			(form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
			return;
		}

		// Bots fill every field, including the hidden one; pretend it worked.
		const honeypot = form.elements.namedItem("_honey") as HTMLInputElement | null;
		if (honeypot?.value) {
			setValues(EMPTY_ENQUIRY);
			setStatus("sent");
			return;
		}

		setStatus("sending");
		try {
			await sendEnquiry(values);
			setValues(EMPTY_ENQUIRY);
			setStatus("sent");
		} catch (error) {
			console.error("Contact form could not be sent:", error);
			setStatus("failed");
		}
	};

	const inputProps = (field: keyof Enquiry) => ({
		id: `contact-${field}`,
		name: field,
		value: values[field],
		onChange: handleChange,
		className: "field__input",
		"aria-invalid": errors[field] ? true : undefined,
		"aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
	});

	const sending = status === "sending";

	return (
		<Section id="contact" eyebrow="Contact" title="Let's work together">
			<div className="contact">
				<div className="contact__intro">
					<p className="contact__text">
						Hiring for a full-stack or frontend role, or have a project in mind? Send me a message. It
						goes straight to my inbox, and I'll get back to you as soon as I can.
					</p>
					<a className="contact__email" href={`mailto:${CONTACT_EMAIL}`}>
						<FiMail aria-hidden="true" />
						{CONTACT_EMAIL}
					</a>
					<p className="contact__location">
						<FiMapPin aria-hidden="true" />
						{profile.location}
					</p>
					<SocialLinks />
				</div>

				<form className="form" onSubmit={handleSubmit} noValidate aria-label="Contact form">
					<div className="form__row">
						<Field id="contact-name" label="Name" error={errors.name}>
							<input {...inputProps("name")} type="text" autoComplete="name" placeholder="Your name" required />
						</Field>
						<Field id="contact-email" label="Email" error={errors.email}>
							<input
								{...inputProps("email")}
								type="email"
								autoComplete="email"
								inputMode="email"
								placeholder="you@company.com"
								required
							/>
						</Field>
					</div>
					<Field id="contact-message" label="Message" error={errors.message}>
						<textarea
							{...inputProps("message")}
							rows={6}
							placeholder="Tell me about the role or project…"
							required
						/>
					</Field>

					{/* Honeypot: hidden from people, but spam bots tend to fill it in. */}
					<input
						className="form__honeypot"
						type="text"
						name="_honey"
						tabIndex={-1}
						autoComplete="off"
						aria-hidden="true"
					/>

					<div className="form__footer">
						<div className="form__actions">
							<button type="submit" className="btn btn--primary" disabled={sending} aria-busy={sending}>
								{sending ? (
									<>
										<FiLoader className="spin" aria-hidden="true" /> Sending…
									</>
								) : (
									<>
										<FiSend aria-hidden="true" /> Send message
									</>
								)}
							</button>
							<p className="form__note">Your details are only used to reply to you.</p>
						</div>

						{/* Always rendered, so screen readers announce messages added to it. */}
						<div className="form__feedback" aria-live="polite">
							{status === "sent" && (
								<p className="form__status form__status--success">
									<FiCheckCircle aria-hidden="true" />
									<span>Thanks for reaching out! Your message has been sent, and I'll reply soon.</span>
								</p>
							)}
							{status === "failed" && (
								<p className="form__status form__status--error">
									<FiAlertCircle aria-hidden="true" />
									<span>
										Sorry, your message couldn't be sent. Please try again, or email me directly at{" "}
										<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
									</span>
								</p>
							)}
						</div>
					</div>
				</form>
			</div>
		</Section>
	);
}
