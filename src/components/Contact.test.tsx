import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CONTACT_EMAIL } from "../data/profile";
import { CONTACT_ENDPOINT } from "../lib/contact";
import Contact from "./Contact";

// Use a stand-in access key so tests don't depend on the real one.
vi.mock("../data/profile", async (importOriginal) => ({
	...(await importOriginal<typeof import("../data/profile")>()),
	WEB3FORMS_ACCESS_KEY: "test-access-key",
}));

/** A form field by its label. (By role, because the "Email" social link has a matching aria-label.) */
const field = (label: string) => screen.getByRole("textbox", { name: label });

function mockFetch(body: unknown, status = 200) {
	const fetchMock = vi.fn().mockResolvedValue({
		ok: status >= 200 && status < 300,
		status,
		json: async () => body,
	});
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
}

async function fillAndSubmit(user: ReturnType<typeof userEvent.setup>) {
	await user.type(field("Name"), "Jane Recruiter");
	await user.type(field("Email"), "jane@company.com");
	await user.type(field("Message"), "Hi Tarun, we have a senior full-stack role you'd suit.");
	await user.click(screen.getByRole("button", { name: /send message/i }));
}

describe("Contact form", () => {
	it("delivers through Web3Forms", () => {
		expect(CONTACT_ENDPOINT).toBe("https://api.web3forms.com/submit");
	});

	it("validates fields, focuses the first problem and sends nothing", async () => {
		const user = userEvent.setup();
		const fetchMock = mockFetch({ success: true });
		render(<Contact />);

		await user.type(field("Email"), "not-an-email");
		await user.click(screen.getByRole("button", { name: /send message/i }));

		expect(screen.getByText("Please enter your name.")).toBeTruthy();
		expect(screen.getByText("Please enter a valid email address.")).toBeTruthy();
		expect(screen.getByText(/at least 10 characters/)).toBeTruthy();
		expect(field("Name").getAttribute("aria-invalid")).toBe("true");
		expect(document.activeElement).toBe(field("Name"));
		expect(fetchMock).not.toHaveBeenCalled();

		// Errors clear as the visitor fixes each field.
		await user.type(field("Name"), "Jane");
		expect(screen.queryByText("Please enter your name.")).toBeNull();
	});

	it("sends the enquiry, confirms it, and clears the form", async () => {
		const user = userEvent.setup();
		const fetchMock = mockFetch({ success: true, message: "Email sent successfully!" });
		render(<Contact />);

		await fillAndSubmit(user);

		expect(await screen.findByText(/your message has been sent/i)).toBeTruthy();
		expect(fetchMock).toHaveBeenCalledTimes(1);

		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(CONTACT_ENDPOINT);
		expect(init.method).toBe("POST");
		expect(JSON.parse(init.body as string)).toEqual({
			access_key: "test-access-key",
			name: "Jane Recruiter",
			email: "jane@company.com",
			message: "Hi Tarun, we have a senior full-stack role you'd suit.",
			subject: "Portfolio enquiry from Jane Recruiter",
			from_name: "Portfolio contact form",
			replyto: "jane@company.com",
		});

		expect((field("Name") as HTMLInputElement).value).toBe("");
		expect((field("Message") as HTMLTextAreaElement).value).toBe("");
	});

	it("keeps the message and offers a direct email link when sending fails", async () => {
		const user = userEvent.setup();
		vi.spyOn(console, "error").mockImplementation(() => {});
		mockFetch({ success: false, message: "Invalid access key." }, 400);
		render(<Contact />);

		await fillAndSubmit(user);

		const error = await screen.findByText(/couldn't be sent/i);
		expect(error.querySelector("a")?.getAttribute("href")).toBe(`mailto:${CONTACT_EMAIL}`);
		expect((field("Name") as HTMLInputElement).value).toBe("Jane Recruiter");
	});

	it("treats a non-boolean success flag as a failure", async () => {
		const user = userEvent.setup();
		vi.spyOn(console, "error").mockImplementation(() => {});
		mockFetch({ success: "true" });
		render(<Contact />);

		await fillAndSubmit(user);

		expect(await screen.findByText(/couldn't be sent/i)).toBeTruthy();
	});

	it("treats a network failure as a failed send", async () => {
		const user = userEvent.setup();
		vi.spyOn(console, "error").mockImplementation(() => {});
		vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
		render(<Contact />);

		await fillAndSubmit(user);

		expect(await screen.findByText(/couldn't be sent/i)).toBeTruthy();
	});

	it("quietly drops submissions that fill the hidden honeypot", async () => {
		const user = userEvent.setup();
		const fetchMock = mockFetch({ success: true });
		const { container } = render(<Contact />);

		(container.querySelector('input[name="_honey"]') as HTMLInputElement).value = "spam";
		await fillAndSubmit(user);

		expect(await screen.findByText(/your message has been sent/i)).toBeTruthy();
		expect(fetchMock).not.toHaveBeenCalled();
	});
});
