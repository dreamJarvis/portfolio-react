import type { IconType } from "react-icons";
import { FiCode, FiCpu, FiDatabase, FiServer } from "react-icons/fi";

export interface SkillGroup {
	title: string;
	icon: IconType;
	skills: string[];
}

/** Grouped exactly as in the resume's "Technical skills" section. */
export const skillGroups: SkillGroup[] = [
	{
		title: "Languages & UI",
		icon: FiCode,
		skills: [
			"JavaScript (ES6+)",
			"TypeScript",
			"Java",
			"React.js",
			"Redux Toolkit",
			"Angular",
			"Material UI",
			"Module Federation",
		],
	},
	{
		title: "Backend & Cloud",
		icon: FiServer,
		skills: ["Node.js", "Express.js", "Spring Boot", "REST", "AWS (EC2, S3)", "Docker", "Kubernetes", "CI/CD"],
	},
	{
		title: "Data & Testing",
		icon: FiDatabase,
		skills: ["MySQL", "MongoDB", "Redis", "Jest", "React Testing Library", "Git", "GitHub"],
	},
	{
		title: "Platforms & AI",
		icon: FiCpu,
		skills: ["Neutrinos (Alpha, SSD, Reels)", "LLM document extraction", "Nutanix object storage"],
	},
];
