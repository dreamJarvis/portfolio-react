import type { IconType } from "react-icons";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { FiMail } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";

/** The address shown on the page and used for the mailto fallback. */
export const CONTACT_EMAIL = "tarunjha3799@gmail.com";

/**
 * Web3Forms access key for the contact form (see src/lib/contact.ts). Messages go
 * to the email address the key was created for. Get one free, without an account,
 * at https://web3forms.com (enter your email, the key arrives by email).
 * The key is meant to be public, so it's safe to keep in front-end code.
 */
export const WEB3FORMS_ACCESS_KEY = "d3200599-8e75-41e4-a53a-744ddb6da949";

export const profile = {
	name: "Tarun Jha",
	initials: "TJ",
	title: "Full-stack Software Engineer",
	location: "Bengaluru, India",
	currentRole: "Software Engineer at Neutrinos",
	summary:
		"4 years building products end to end, including 1.5+ years in insurance tech. I specialise in performance: low-latency REST APIs in Node.js, Redis and client-side caching, and fast React and Angular frontends.",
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
		"I'm a full-stack software engineer with 4 years of experience building products end to end, including 1.5+ years in insurance tech, where I've built claims platforms: claim intake across call-centre and email channels, LLM-based claim-form extraction, and claim-management UIs.",
		"My focus is performance: low-latency REST APIs in Node.js/Express.js, Redis and client-side caching, and fast React/Angular frontends. I've worked across micro-frontend architecture with Module Federation, server-driven UI, microservices migrations and AI document extraction, using MySQL/MongoDB, and Docker and Kubernetes with CI/CD.",
	],
	facts: [
		{ label: "Experience", value: "4 years" },
		{ label: "Domain", value: "Insurance tech, 1.5+ yrs" },
		{ label: "Currently", value: "Software Engineer, Neutrinos" },
		{ label: "Based in", value: "Bengaluru, India" },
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
