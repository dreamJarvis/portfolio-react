import { WEB3FORMS_ACCESS_KEY } from "../data/profile";

/**
 * Contact-form delivery through Web3Forms (https://web3forms.com), which emails
 * each submission to the address the access key was created for. No backend needed.
 *
 * (FormSubmit was used before, but security software such as Seqrite blocks
 * formsubmit.co as a phishing site, so messages never left the browser.)
 */
export const CONTACT_ENDPOINT = "https://api.web3forms.com/submit";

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

interface Web3FormsResponse {
	success?: boolean;
	message?: string;
	body?: { message?: string };
}

export async function sendEnquiry(enquiry: Enquiry, timeoutMs = 15000): Promise<void> {
	if (!WEB3FORMS_ACCESS_KEY) {
		throw new Error("Contact form is not configured: set WEB3FORMS_ACCESS_KEY in src/data/profile.ts");
	}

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
				access_key: WEB3FORMS_ACCESS_KEY,
				name,
				email,
				message,
				subject: `Portfolio enquiry from ${name}`,
				from_name: "Portfolio contact form",
				replyto: email,
			}),
			signal: controller.signal,
		});

		let data: Web3FormsResponse = {};
		try {
			data = (await response.json()) as Web3FormsResponse;
		} catch {
			// Non-JSON body; fall through to the status check below.
		}

		if (!response.ok || data.success !== true) {
			throw new Error(
				data.message || data.body?.message || `Contact form request failed with status ${response.status}`,
			);
		}
	} finally {
		clearTimeout(timer);
	}
}
