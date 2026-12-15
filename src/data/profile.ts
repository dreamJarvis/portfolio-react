import type { IconType } from "react-icons";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { FiMail } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";

/**
 * Where contact-form enquiries are delivered (via FormSubmit, see src/lib/contact.ts)
 * and the address shown on the page.
 */
export const CONTACT_EMAIL = "tarunjha3799@gmail.com";

/**
 * FormSubmit form id. It is your email address until you activate the form; the
 * activation email also gives you a random alias you can paste here instead, so
 * your address isn't readable in the page source.
 */
export const CONTACT_FORM_ID = CONTACT_EMAIL;

export const profile = {
	name: "Tarun Jha",
	initials: "TJ",
	title: "Full-stack Software Engineer",
	location: "New Delhi, India",
	currentRole: "Software Engineer at Neutrinos",
	summary:
		"4 years building products end to end, including 1.5+ years in insurance tech. I specialise in performance: low-latency REST APIs in Node.js and Spring Boot, Redis and client-side caching, and fast React and Angular frontends.",
	/** Phrases cycled by the typewriter in the hero, after "I build …". */
	focusAreas: [
		"low-latency REST APIs.",
		"fast React & Angular frontends.",
		"micro-frontends with Module Federation.",
		"LLM-powered document extraction.",
	],
} as const;

export const about = {
	paragraphs: [
		"I'm a full-stack software engineer with 4 years of experience building products end to end, including 1.5+ years in insurance tech. At Neutrinos I own the geyser claims flow for CIB, a South African insurer, from the Node.js/Express.js backend and LLM-based claim-form extraction to the Angular UI.",
		"My focus is performance: low-latency REST APIs in Node.js/Express.js and Spring Boot, Redis and client-side caching, and fast React/Angular frontends and micro-frontends, backed by MySQL/MongoDB and shipped with Docker and Kubernetes. Before Neutrinos I worked at Guidewire, joined Velsera as a founding engineer, and started my career at GlobalLogic (Hitachi Digital).",
	],
	facts: [
		{ label: "Experience", value: "4 years" },
		{ label: "Domain", value: "Insurance tech, 1.5+ yrs" },
		{ label: "Currently", value: "Software Engineer, Neutrinos" },
		{ label: "Based in", value: "New Delhi, India" },
	],
	education: {
		degree: "B.E., Computer Science",
		school: "Chandigarh University, India",
		period: "2017 – 2021",
	},
	publication: {
		title:
			"Redefining Customer Acquisition Operations: A Predictive CLV Optimization Playbook for Dynamic Marketing Planning",
		venue: "JISEM Journal",
		year: "2024",
	},
} as const;

export interface SocialLink {
	label: string;
	href: string;
	icon: IconType;
}

export const socialLinks: SocialLink[] = [
	{ label: "GitHub", href: "https://github.com/dreamJarvis", icon: FaGithub },
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/tarun-jha-60242b193/",
		icon: FaLinkedinIn,
	},
	{
		label: "LeetCode",
		href: "https://leetcode.com/u/theTrojanHorse/",
		icon: SiLeetcode,
	},
	{ label: "Email", href: `mailto:${CONTACT_EMAIL}`, icon: FiMail },
];
