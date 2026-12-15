/**
 * Work history, newest first. Mirrors the resume.
 * Wrap text in **double asterisks** to render it bold (used for metrics).
 */
export interface Role {
	company: string;
	/** Shown in brackets after the company name, e.g. "via NexsysIT". */
	companyDetail?: string;
	title: string;
	start: string;
	end: string;
	current?: boolean;
	highlights: string[];
	tags: string[];
}

export const experience: Role[] = [
	{
		company: "Neutrinos",
		companyDetail: "via NexsysIT",
		title: "Software Engineer",
		start: "Apr 2026",
		end: "Present",
		current: true,
		highlights: [
			"Owned the geyser claims flow for client **CIB**, a South African insurer, across call-centre and email channels: **Node.js/Express.js** backend and Angular UI on Neutrinos (Alpha, SSD, Reels), built for **300–500 claims/day**.",
			"Built **LLM**-based claim-form extraction with an **~89% success rate**; claims at **≥90% confidence** auto-register from the extracted JSON, and the rest go to agent review.",
			"Cached **Nutanix** object-storage references in **Redis** to avoid repeated storage lookups during claim extraction.",
			"Built a **REST orchestration layer** that queries claim data from **MySQL** by claim type and aggregates the claim summary, attached documents and current status; deployed on **Docker/Kubernetes** via CI/CD.",
		],
		tags: ["Node.js", "Express.js", "Angular", "LLM extraction", "Redis", "MySQL", "Docker", "Kubernetes"],
	},
	{
		company: "SuryavedaHerbals",
		title: "Operations Manager (Family Business)",
		start: "Apr 2025",
		end: "Apr 2026",
		highlights: [
			"Redesigned supply-chain and production planning, cutting delivery time by **12%** and lead time by **20%**.",
		],
		tags: ["Operations", "Supply chain", "Production planning"],
	},
	{
		company: "Guidewire",
		title: "Software Engineer",
		start: "Jul 2024",
		end: "Mar 2025",
		highlights: [
			"Delivered the motor/vehicle claim management UI as a single-page flow, cutting average claim submission time by **~30%** and reducing support escalations.",
			"Key contributor to splitting a monolithic UI into micro-frontends with **Module Federation**, cutting initial load time by **~15%** and removing cross-team deployment dependencies.",
			"Implemented an **80% coverage** CI/CD gate with Jest and React Testing Library; built typed, reusable components.",
		],
		tags: ["React", "TypeScript", "Module Federation", "Jest", "React Testing Library"],
	},
	{
		company: "Velsera",
		title: "Software Engineer (Founding Team)",
		start: "Apr 2022",
		end: "Oct 2023",
		highlights: [
			"As **founding engineer**, architected the React.js/Material UI frontend framework adopted by every later engineer.",
			"Built a JSON-driven engine (React JSON Schema Form) for server-controlled UI, shortening UI release cycles.",
			"Cut redundant API calls by **~15%** with RTK Query caching; removed **4+ levels** of prop drilling with Redux.",
		],
		tags: ["React", "Material UI", "Redux Toolkit", "RTK Query", "React JSON Schema Form"],
	},
	{
		company: "GlobalLogic",
		companyDetail: "Hitachi Digital",
		title: "Associate Software Engineer",
		start: "Aug 2021",
		end: "Mar 2022",
		highlights: [
			"Built Java/Spring Boot and Angular features for an Employee Management System serving **1,000+** employees.",
			"Contributed to a DDD microservices migration; cut API latency via caching, pagination and compression.",
		],
		tags: ["Java", "Spring Boot", "Angular", "Microservices"],
	},
];
