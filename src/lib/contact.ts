import { CONTACT_FORM_ID } from "../data/profile";

/**
 * Contact-form delivery through FormSubmit (https://formsubmit.co), which forwards
 * each submission to the owner's inbox without a backend or API key.
 *
 * First use: the first message sent triggers an "Activate Form" email to the
 * address in CONTACT_FORM_ID. Messages are delivered once that link is clicked.
 */
export const CONTACT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_FORM_ID}`;

export interface Enquiry {
	name: string;
	email: string;
	message: string;
}

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const MESSAGE_MIN_LENGTH = 10;
export const MESSAGE_MAX_LENGTH = 5000;

export function validateEnquiry({ name, email, message }: Enquiry): EnquiryErrors {
	const errors: EnquiryErrors = {};

	if (!name.trim()) errors.name = "Please enter your name.";
	else if (name.trim().length > 100) errors.name = "Please keep your name under 100 characters.";

	if (!email.trim()) errors.email = "Please enter your email address.";
	else if (!EMAIL_PATTERN.test(email.trim())) errors.email = "Please enter a valid email address.";

	const trimmedMessage = message.trim();
	if (trimmedMessage.length < MESSAGE_MIN_LENGTH)
		errors.message = `Please write a message of at least ${MESSAGE_MIN_LENGTH} characters.`;
	else if (trimmedMessage.length > MESSAGE_MAX_LENGTH)
		errors.message = `Please keep your message under ${MESSAGE_MAX_LENGTH} characters.`;

	return errors;
}

interface FormSubmitResponse {
	success?: boolean | string;
	message?: string;
}

export async function sendEnquiry(enquiry: Enquiry, timeoutMs = 15000): Promise<void> {
	const name = enquiry.name.trim();
	const email = enquiry.email.trim();
	const message = enquiry.message.trim();

	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), timeoutMs);

	try {
		const response = await fetch(CONTACT_ENDPOINT, {
			method: "POST",
			headers: { "Content-Type": "application/json", Accept: "application/json" },
			body: JSON.stringify({
				name,
				email,
				message,
				_subject: `Portfolio enquiry from ${name}`,
				_replyto: email,
				_template: "table",
			}),
			signal: controller.signal,
		});

		let data: FormSubmitResponse = {};
		try {
			data = (await response.json()) as FormSubmitResponse;
		} catch {
			// Non-JSON body; fall through to the status check below.
		}

		// FormSubmit reports success as the string "true".
		const succeeded = response.ok && (data.success === true || data.success === "true");
		if (!succeeded) {
			throw new Error(data.message || `Contact form request failed with status ${response.status}`);
		}
	} finally {
		clearTimeout(timer);
	}
}
