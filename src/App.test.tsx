import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
	it("renders the hero and every section", () => {
		render(<App />);

		expect(screen.getByRole("heading", { level: 1, name: /tarun jha/i })).toBeTruthy();
		for (const title of [
			/a bit about me/i,
			/where i've worked/i,
			/tools i work with/i,
			/things i've built/i,
			/let's work together/i,
		]) {
			expect(screen.getByRole("heading", { level: 2, name: title })).toBeTruthy();
		}
	});

	it("only links the nav to sections that exist", () => {
		render(<App />);
		const nav = screen.getByRole("navigation", { name: /primary/i });
		const links = within(nav).getAllByRole("link");

		expect(links.map((link) => link.textContent)).toEqual(["About", "Experience", "Skills", "Projects", "Contact"]);
		for (const link of links) {
			const id = link.getAttribute("href")!.slice(1);
			expect(document.getElementById(id), `#${id}`).not.toBeNull();
		}
	});

	it("lists the resume's roles, newest first, with the current one marked", () => {
		render(<App />);
		const section = document.getElementById("experience")!;
		const roles = within(section).getAllByRole("article");

		const summary = roles.map((role) => ({
			title: within(role).getByRole("heading", { level: 3 }).textContent,
			company: role.querySelector(".role__company")?.textContent,
			period: role.querySelector(".role__period")?.textContent,
		}));
		expect(summary).toEqual([
			{ title: "Software Engineer", company: "Neutrinos (via NexsysIT)", period: "CurrentApr 2026 – Present" },
			{ title: "Operations Manager (Family Business)", company: "SuryavedaHerbals", period: "Apr 2025 – Apr 2026" },
			{ title: "Software Engineer", company: "Guidewire", period: "Jul 2024 – Mar 2025" },
			{ title: "Software Engineer (Founding Team)", company: "Velsera", period: "Apr 2022 – Oct 2023" },
			{ title: "Associate Software Engineer", company: "GlobalLogic (Hitachi Digital)", period: "Aug 2021 – Mar 2022" },
		]);

		// Metrics from the resume are emphasised.
		expect(within(roles[0]).getByText("~89% success rate").tagName).toBe("STRONG");
	});

	it("opens and closes the mobile menu", async () => {
		const user = userEvent.setup();
		render(<App />);

		const toggle = screen.getByRole("button", { name: /open menu/i });
		expect(toggle.getAttribute("aria-expanded")).toBe("false");

		await user.click(toggle);
		expect(toggle.getAttribute("aria-expanded")).toBe("true");
		expect(toggle.getAttribute("aria-label")).toBe("Close menu");

		await user.keyboard("{Escape}");
		expect(toggle.getAttribute("aria-expanded")).toBe("false");
		expect(document.activeElement).toBe(toggle);

		await user.click(toggle);
		await user.click(screen.getByRole("link", { name: "Projects" }));
		expect(toggle.getAttribute("aria-expanded")).toBe("false");
	});

	it("filters projects by category", async () => {
		const user = userEvent.setup();
		render(<App />);
		const section = document.getElementById("projects")!;
		const projectCount = () => within(section).getAllByRole("article").length;

		expect(projectCount()).toBe(10);

		await user.click(within(section).getByRole("button", { name: "AI / ML" }));
		expect(projectCount()).toBe(4);
		expect(within(section).getAllByRole("heading", { level: 3 })[0].textContent).toBe("AI Resume Analyzer");
		expect(within(section).getByRole("button", { name: "AI / ML" }).getAttribute("aria-pressed")).toBe("true");

		await user.click(within(section).getByRole("button", { name: "Web" }));
		expect(projectCount()).toBe(6);
	});
});
