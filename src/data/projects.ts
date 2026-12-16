import globeImg from "../assets/Images/3d-globe.jpg";
import resumeAnalyzerImg from "../assets/Images/ai-resume-analyzer.jpg";
import attendanceImg from "../assets/Images/attendenceSys.jpg";
import resumeBuilderImg from "../assets/Images/cveditor.jpeg";
import expenseTrackerImg from "../assets/Images/guy_comp.jpg";
import movieExplorerImg from "../assets/Images/imdb.png";
import imageRecognitionImg from "../assets/Images/img_recpog.jpg";
import notepadImg from "../assets/Images/notepad.jpg";
import socialMediaImg from "../assets/Images/socialMediaApp.png";
import speechRecognitionImg from "../assets/Images/speechRecog.png";

export type ProjectCategory = "web" | "ai-ml";

export interface Project {
	title: string;
	description: string;
	category: ProjectCategory;
	image: string;
	tech: string[];
	repo?: string;
	live?: string;
}

export const projectCategories: { id: ProjectCategory | "all"; label: string }[] = [
	{ id: "all", label: "All" },
	{ id: "web", label: "Web" },
	{ id: "ai-ml", label: "AI / ML" },
];

export const projects: Project[] = [
	{
		title: "Pingle : Social Media App",
		description: "A full-stack social media app for introverts.",
		category: "web",
		image: socialMediaImg,
		tech: ["React", "Material UI", "GraphQL", "Expressjs", "NodeJS", "MongoDB"],
		repo: "https://github.com/dreamJarvis/social-media-app",
		live: "https://pingle-j61y.onrender.com/login",
	},
	{
		title: "ATS Resume Builder",
		description: "Build an ATS-friendly resume, or upload the one you have, see what to fix to raise its ATS score, apply the fixes you pick in one go, and get job recommendations with an estimated chance of being shortlisted.",
		category: "web",
		image: resumeBuilderImg,
		tech: ["React", "Redux", "Tailwind CSS", "ExpressJS", "Nodejs", "MySQL", "Ollama"],
		repo: "https://github.com/dreamJarvis/resume-editor",
		live: "https://dreamjarvis.github.io/resume-editor/login",
	},
	{
		title: "AI Resume Analyzer",
		description:
			"Upload a PDF resume with the target job title and description to get an ATS score and AI feedback on tone, content, structure and skills. Analysis is powered by Claude through Puter.js.",
		category: "ai-ml",
		image: resumeAnalyzerImg,
		tech: ["React", "TypeScript", "React Router", "Tailwind CSS", "Zustand", "Puter.js", "Claude AI"],
		repo: "https://github.com/dreamJarvis/ai-resume-analyzer",
		live: "https://resume-ai-analyser-2-8cspr.puter.site/",
	},
	{
		title: "3D Map Renderer",
		description: "A web app that renders an interactive 3D map.",
		category: "web",
		image: globeImg,
		tech: ["React", "Redux"],
		repo: "https://github.com/dreamJarvis/3d_map_render/",
		live: "https://dreamjarvis.github.io/3d_map_render/",
	},
	{
		title: "NotePad",
		description: "A note-keeping application.",
		category: "web",
		image: notepadImg,
		tech: ["HTML5", "CSS", "JavaScript", "Bootstrap"],
		repo: "https://github.com/dreamJarvis/NotePad",
		live: "https://dreamjarvis.github.io/NotePad/",
	},
	{
		title: "Movie Explorer",
		description: "A web app for searching movies and browsing their details.",
		category: "web",
		image: movieExplorerImg,
		tech: ["HTML5", "CSS", "JavaScript", "Bootstrap"],
		repo: "https://github.com/dreamJarvis/Movie-Info",
		live: "https://dreamjarvis.github.io/Movie-Info/",
	},
	{
		title: "Expense Tracker",
		description: "An app to manage and keep track of daily expenses.",
		category: "web",
		image: expenseTrackerImg,
		tech: ["HTML5", "CSS", "JavaScript", "Bootstrap"],
		repo: "https://github.com/dreamJarvis/ExpenseTracker",
		live: "https://dreamjarvis.github.io/ExpenseTracker/",
	},
	{
		title: "Speech Recognition Using NLP",
		description: "Summarises a spoken lecture and returns the summary as a text or audio file.",
		category: "ai-ml",
		image: speechRecognitionImg,
		tech: ["Python", "NLTK", "Google Text-to-Speech"],
		repo: "https://github.com/dreamJarvis/speech-recognition-and-summarizer-using-natural-language-processing-NLP",
	},
	{
		title: "Attendance System Using Facial Recognition",
		description: "Marks attendance automatically by recognising each person from their facial data.",
		category: "ai-ml",
		image: attendanceImg,
		tech: ["Python", "OpenCV", "NumPy", "openpyxl"],
		repo: "https://github.com/dreamJarvis/Attendence-System-Using-Facial-Recognition",
	},
	{
		title: "Speech-Embedded Image Recognition",
		description: "Detects faces with facial recognition and announces the result as speech.",
		category: "ai-ml",
		image: imageRecognitionImg,
		tech: ["Python", "OpenCV", "NumPy", "pyttsx3", "openpyxl"],
		// NOTE: this link was carried over from the old site and points to a repo
		// named "splitwise", which looks wrong. Replace it with the right repository.
		repo: "https://github.com/dreamJarvis/splitwise",
	},
];
