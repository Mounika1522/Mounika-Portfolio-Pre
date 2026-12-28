import React, { useState, useEffect, useRef } from "react";
import WelcomeMessage from "./WelcomeMessage.jsx";
import LandingPage from "./LandingPage.jsx";
import { createPortfolioSaver } from "./portfolioSave.js";
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  Download,
  ExternalLink,
  Code2,
  Database,
  Wrench,
  Server,
  Layout,
  Briefcase,
  GraduationCap,
  Award,
  FileText,
  Send,
  Sun,
  Moon,
  Lock,
  LogOut,
  LayoutDashboard,
  User,
  Sliders,
  Plus,
  Trash2,
  Edit3,
  Check,
  X,
  Eye,
  EyeOff,
  Upload,
  RefreshCw,
  Menu,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Terminal,
} from "lucide-react";

// Default resume data strictly extracted from Kodige Mounika's resume
const BASE_DATA = {
  theme: {
    primaryColor: "#008C65", // Emerald Green
    darkMode: false,
  },
  sectionsVisible: {
    home: true,
    about: true,
    skills: true,
    experience: true,
    projects: true,
    education: true,
    certifications: true,
    resume: true,
    contact: true,
  },
  personal: {
    name: "Kodige Mounika",
    title: "Frontend Developer | Full Stack Developer",
    phone: "+91 9014083417",
    email: "kodigemounika08@gmail.com",
    linkedinHandle: "kodige-mounika-5a12013b7",
    linkedinUrl: "#",
    githubHandle: "Mounika1522",
    githubUrl: "https://github.com/Mounika1522",
    location: "Andhra Pradesh, India",
    profilePhoto: null, // base64 DataURL when uploaded
    summary:
      "Results-driven Full Stack Developer Associate with hands-on experience engineering AURON COLLECT, a full-stack SaaS invoice and collections management platform using React.js, Vite, Tailwind CSS, Node.js, Express.js, Prisma ORM, and PostgreSQL. Proficient in building responsive dashboards, multi-portal user workflows, and REST API-integrated interfaces. Currently advancing backend expertise in Java and Spring Boot at AchieversIT. Seeking entry-level Frontend or Full Stack Developer opportunities.",
    careerObjective:
      "To contribute as a Frontend or Full Stack Developer in a growth-oriented IT organization, applying hands-on experience in React.js, Node.js, Express.js, and PostgreSQL while continuously expanding expertise in Java and Spring Boot to deliver scalable, user-centric software solutions.",
    interests: [
      "Full Stack Web Development",
      "Responsive UI/UX Engineering",
      "Multi-Portal SaaS Dashboards",
      "REST API Integration",
      "Java & Spring Boot Backend",
    ],
  },
  skills: [
    // Frontend
    { id: "s1", name: "React.js", category: "Frontend", level: 90 },
    { id: "s2", name: "JavaScript (ES6+)", category: "Frontend", level: 88 },
    { id: "s3", name: "HTML5", category: "Frontend", level: 95 },
    { id: "s4", name: "CSS3", category: "Frontend", level: 92 },
    { id: "s5", name: "Tailwind CSS", category: "Frontend", level: 90 },
    { id: "s6", name: "Bootstrap", category: "Frontend", level: 85 },
    { id: "s7", name: "Vite", category: "Frontend", level: 88 },
    { id: "s8", name: "Recharts", category: "Frontend", level: 82 },
    { id: "s9", name: "Responsive Design", category: "Frontend", level: 92 },
    // Backend
    { id: "s10", name: "Node.js", category: "Backend", level: 80 },
    { id: "s11", name: "Express.js", category: "Backend", level: 80 },
    { id: "s12", name: "REST APIs", category: "Backend", level: 85 },
    { id: "s13", name: "Prisma ORM", category: "Backend", level: 78 },
    {
      id: "s14",
      name: "Spring Boot (In Progress)",
      category: "Backend",
      level: 45,
    },
    // Database
    { id: "s15", name: "PostgreSQL", category: "Database", level: 80 },
    { id: "s16", name: "SQL", category: "Database", level: 82 },
    // Tools
    { id: "s17", name: "Git", category: "Tools", level: 88 },
    { id: "s18", name: "GitHub", category: "Tools", level: 90 },
    { id: "s19", name: "VS Code", category: "Tools", level: 92 },
    // Familiar with
    { id: "s20", name: "Java (Basics)", category: "Familiar with", level: 55 },
  ],
  experience: [
    {
      id: "exp1",
      company: "Alpha Auron Private Limited",
      role: "Full Stack Developer Associate",
      duration: "Oct 2026 – Dec 2026",
      responsibilities: [
        "Architected and developed the React.js frontend for AURON COLLECT using Vite and Tailwind CSS, delivering distinct Business Portal and Customer Portal interfaces.",
        "Built interactive analytics dashboards and reporting screens with Recharts, streamlining customer, invoice, receipt, and payment workflows.",
        "Integrated frontend UI components seamlessly with backend REST APIs to support real-time data synchronization and state updates.",
        "Engineered backend routes and controllers using Node.js and Express.js, and managed database schemas via Prisma ORM with PostgreSQL.",
        "Implemented core authentication and subscription-related features, improving application security and user access control.",
        "Performed thorough feature testing and debugging while collaborating through structured Git and GitHub version control workflows.",
      ],
      technologies: [
        "React.js",
        "Vite",
        "Tailwind CSS",
        "Recharts",
        "Node.js",
        "Express.js",
        "Prisma ORM",
        "PostgreSQL",
        "Git",
        "GitHub",
      ],
    },
  ],
  projects: [
    {
      id: "p1",
      title: "AURON COLLECT",
      category: "Full Stack",
      description:
        "Engineered a full-stack SaaS invoice and collections management application with dual-portal architecture (Business Portal & Customer Portal) and interactive reporting.",
      technologies: [
        "React.js",
        "Vite",
        "Tailwind CSS",
        "Recharts",
        "Node.js",
        "Express.js",
        "Prisma",
        "PostgreSQL",
      ],
      githubLabel: "Mounika1522/AURON-COLLECT",
      githubUrl: "https://github.com/Mounika1522/AURON-COLLECT",
      liveUrl: "#",
      screenshot: null,
    },
    {
      id: "p2",
      title: "Meal Finder",
      category: "Frontend",
      description:
        "Developed a responsive web application featuring clean UI navigation, interactive meal search functionality, and comprehensive Meal Details pages.",
      technologies: ["HTML", "CSS", "JavaScript"],
      githubLabel: "Mounika1522",
      githubUrl: "https://github.com/Mounika1522",
      liveUrl: "#",
      screenshot: null,
    },
    {
      id: "p3",
      title: "Ecommerce - TechShop",
      category: "Frontend",
      description:
        "Built a mobile-responsive e-commerce website featuring structured electronics product sections with images, pricing, and detailed technical specifications.",
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      githubLabel: "Mounika1522",
      githubUrl: "https://github.com/Mounika1522",
      liveUrl: "#",
      screenshot: null,
    },
  ],
  education: [
    {
      id: "ed1",
      qualification: "B.Tech, ECE",
      institution: "Gates Institute of Technology, Gooty",
      year: "2022–2026",
      score: "72.81%",
      notes: "",
    },
    {
      id: "ed2",
      qualification: "Intermediate (MPC)",
      institution: "Narayana Junior College, Hindupur",
      year: "2020–2022",
      score: "52.6%",
      notes: "",
    },
    {
      id: "ed3",
      qualification: "SSC",
      institution: "ZP High School, Kotnur",
      year: "2019–2020",
      score: "93%",
      notes: "",
    },
    {
      id: "ed4",
      qualification: "Full Stack Development Program",
      institution: "AchieversIT",
      year: "In Progress",
      score: "Currently Running",
      notes:
        "Coursework includes React.js, SQL, Java, and Spring Boot (Currently Running).",
    },
  ],
  certifications: [
    {
      id: "c1",
      name: "HTML, CSS, JS for Web Developers",
      issuer: "Coursera",
      fileData: null,
      fileName: null,
    },
    {
      id: "c2",
      name: "C for Everyone: Programming Fundamentals",
      issuer: "Coursera",
      fileData: null,
      fileName: null,
    },
  ],
  resumeFile: {
    fileName: "Kodige Mounika - Fullstack Developer.pdf",
    fileData: null, // DataURL when replaced via Admin
    updatedAt: "Default Resume Data",
  },
  landingPageSettings: {
    name: "Kodige Mounika",
    tagline: "I build responsive React dashboards and web apps.",
    profilePhoto: null,
    exploreButtonText: "Explore My Portfolio →",
  },
  welcomeMessageSettings: {
    photo: null,
    heading: "Welcome!",
    subtitle: "Opening my portfolio...",
  },
};

const STORAGE_KEY = "kodige_mounika_portfolio_v1";

const RESUME_PDF = "/resume.pdf";
const PROFILE_GH = "https://github.com/Mounika1522";
const blank = (u) => !u || u === "#";

// Fills the new details into old saved data once, without overwriting your edits
function upgrade(d) {
  if (d.v2) return d;
  const links = {
    p2: {
      liveUrl: "https://mealfinder-lime.vercel.app/",
      githubUrl: PROFILE_GH + "/MEAL-FINDER",
    },
    p3: { liveUrl: "https://ecommerceproject-ten-olive.vercel.app/" },
  };
  const p = d.personal;
  return {
    ...d,
    v2: true,
    personal: {
      ...p,
      title:
        p.title === "Frontend Developer | Full Stack Developer"
          ? "Frontend Developer | React.js Developer | Java Full Stack Developer"
          : p.title,
      linkedinUrl: blank(p.linkedinUrl)
        ? "https://linkedin.com/in/kodige-mounika-5a12013b7"
        : p.linkedinUrl,
    },
    skills: d.skills.some((k) => k.name === "Python")
      ? d.skills
      : [
          ...d.skills,
          { id: "s21", name: "Python", category: "Familiar with", level: 50 },
        ],
    projects: d.projects.map((x) => {
      const n = links[x.id];
      if (!n) return x;
      return {
        ...x,
        liveUrl: blank(x.liveUrl) ? n.liveUrl : x.liveUrl,
        githubUrl:
          n.githubUrl && x.githubUrl === PROFILE_GH ? n.githubUrl : x.githubUrl,
      };
    }),
  };
}
const DEFAULT_PORTFOLIO_DATA = upgrade(BASE_DATA);
const MAX_COMPRESSED_IMAGE_BYTES = 450 * 1024;
const MAX_SOURCE_IMAGE_BYTES = 12 * 1024 * 1024;
const MAX_RESUME_FILE_BYTES = 4 * 1024 * 1024;
const MAX_PORTFOLIO_PAYLOAD_BYTES = 7.5 * 1024 * 1024;

export function normalizePortfolioData(saved) {
  const data = saved ? upgrade(saved) : DEFAULT_PORTFOLIO_DATA;
  return {
    ...data,
    landingPageSettings: {
      ...DEFAULT_PORTFOLIO_DATA.landingPageSettings,
      ...(data.landingPageSettings || {}),
    },
    welcomeMessageSettings: {
      ...DEFAULT_PORTFOLIO_DATA.welcomeMessageSettings,
      ...(data.welcomeMessageSettings || {}),
    },
  };
}

async function compressImageFile(file) {
  const supportedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  if (!supportedTypes.includes(file.type)) {
    throw new Error("Choose a JPG, PNG, GIF, or WebP image.");
  }
  if (file.size > MAX_SOURCE_IMAGE_BYTES) {
    throw new Error("Choose an image smaller than 12 MB.");
  }

  const objectUrl = URL.createObjectURL(file);
  const image = new Image();
  try {
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error("This image could not be opened."));
      image.src = objectUrl;
    });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }

  let width = image.naturalWidth;
  let height = image.naturalHeight;
  const initialScale = Math.min(1, 1200 / Math.max(width, height));
  width = Math.round(width * initialScale);
  height = Math.round(height * initialScale);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Image compression is unavailable.");

  for (let attempt = 0; attempt < 6; attempt += 1) {
    canvas.width = width;
    canvas.height = height;
    context.drawImage(image, 0, 0, width, height);
    const quality = Math.max(0.42, 0.82 - attempt * 0.08);
    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", quality),
    );
    if (!blob) throw new Error("This image could not be compressed.");
    if (blob.size <= MAX_COMPRESSED_IMAGE_BYTES) {
      return await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () =>
          reject(new Error("The compressed image could not be read."));
        reader.readAsDataURL(blob);
      });
    }
    width = Math.max(1, Math.round(width * 0.8));
    height = Math.max(1, Math.round(height * 0.8));
  }

  throw new Error("The image is too large after compression. Choose another image.");
}

const ICONS = {
  react: "react",
  javascript: "javascript",
  html: "html5",
  css3: "css3",
  tailwind: "tailwindcss",
  bootstrap: "bootstrap",
  vite: "vitejs",
  node: "nodejs",
  express: "express",
  postgres: "postgresql",
  mysql: "mysql",
  prisma: "prisma",
  spring: "spring",
  python: "python",
  java: "java",
  github: "github",
  git: "git",
  "vs code": "vscode",
};
const TechIcon = ({ name }) => {
  const key = Object.keys(ICONS).find((k) => name.toLowerCase().includes(k));
  if (!key) return <Code2 className="w-6 h-6 text-teal-600" />;
  const i = ICONS[key];
  return (
    <span className="w-9 h-9 p-1.5 rounded-lg bg-white shadow-sm flex shrink-0">
      <img
        src={`https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${i}/${i}-original.svg`}
        alt=""
        loading="lazy"
      />
    </span>
  );
};

const RoleTicker = ({ roles }) => {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((v) => v + 1), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span key={n} className="role inline-block">
      {roles[n % roles.length]}
    </span>
  );
};

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;800&display=swap');
.pf h1,.pf h2,.pf h3{font-family:Sora,system-ui,sans-serif}
.pf section{scroll-margin-top:4rem}
.pf .glass{backdrop-filter:blur(14px);border-color:rgba(13,148,136,.28);transition:transform .25s,box-shadow .25s}
.pf .glass:hover{box-shadow:0 14px 40px -14px rgba(13,148,136,.45)}
.pf #home{min-height:calc(100vh - 4rem);display:flex;align-items:center;background:linear-gradient(120deg,rgba(0,140,101,.13),transparent 45%,rgba(13,148,136,.18));background-size:200% 200%;animation:drift 14s ease-in-out infinite alternate}
.pf #home>.relative{width:100%;animation:rise .8s both}
.pf .blob{position:absolute;width:22rem;height:22rem;border-radius:50%;background:#14b8a6;opacity:.16;filter:blur(70px);animation:float 9s ease-in-out infinite alternate;pointer-events:none}
.pf .name{display:block;background:linear-gradient(90deg,#059669,#0d9488,#2dd4bf);-webkit-background-clip:text;background-clip:text;color:transparent}
.pf .role{animation:rise .45s both}
.pf section button,.pf section a.flex-1{position:relative;overflow:hidden}
.pf section button::after,.pf section a.flex-1::after{content:'';position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.35),transparent 65%);transform:translateX(-110%);transition:transform .6s}
.pf section button:hover::after,.pf section a.flex-1:hover::after{transform:translateX(110%)}
.pf .tl{position:relative;padding-left:1.75rem}
.pf .tl::before{content:'';position:absolute;left:.4rem;top:0;bottom:0;width:2px;background:linear-gradient(#059669,#2dd4bf)}
.pf .tl>div{position:relative}
.pf .tl>div::after{content:'';position:absolute;left:-1.75rem;top:1.75rem;width:.9rem;height:.9rem;border-radius:50%;background:#0d9488;box-shadow:0 0 0 4px rgba(45,212,191,.3)}
.pf .cue{position:absolute;bottom:1rem;left:50%;animation:float 1.2s ease-in-out infinite alternate}
.pf :focus-visible{outline:3px solid #14b8a6;outline-offset:2px}
@supports (animation-timeline:view()){.pf section:not(#home)>div{animation:rise linear both;animation-timeline:view();animation-range:entry 0% entry 25%}}
@keyframes rise{from{opacity:0;transform:translateY(22px)}}
@keyframes float{to{transform:translateY(18px)}}
@keyframes drift{to{background-position:100% 100%}}
@media (prefers-reduced-motion:reduce){.pf *,.pf *::after{animation:none!important;transition:none!important}}
`;

// Helper to render crisp SVG/CSS mockups for projects without custom screenshots
const ProjectMockup = ({ project, accent }) => {
  if (project.screenshot) {
    return (
      <img
        src={project.screenshot}
        alt={project.title}
        className="w-full h-44 object-cover rounded-t-xl border-b border-emerald-900/10"
      />
    );
  }
  const titleLower = project.title.toLowerCase();
  if (titleLower.includes("auron")) {
    return (
      <div className="w-full h-44 bg-gradient-to-br from-[#064E3B] to-[#008C65] p-4 rounded-t-xl flex flex-col justify-between text-white relative overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#A7F3D0]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/15">
            Dual-Portal SaaS
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-2">
          <div className="bg-white/12 backdrop-blur-sm rounded-lg p-2">
            <div className="text-[9px] text-[#A7F3D0]">Business</div>
            <div className="text-sm font-bold">Portal</div>
          </div>
          <div className="bg-white/12 backdrop-blur-sm rounded-lg p-2">
            <div className="text-[9px] text-[#A7F3D0]">Customer</div>
            <div className="text-sm font-bold">Portal</div>
          </div>
          <div className="bg-white/12 backdrop-blur-sm rounded-lg p-2">
            <div className="text-[9px] text-[#A7F3D0]">Analytics</div>
            <div className="text-sm font-bold">Recharts</div>
          </div>
        </div>
        <div className="flex items-end gap-1.5 h-10 mt-2">
          {[45, 70, 55, 85, 65, 95, 78, 88].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className="flex-1 bg-[#A7F3D0]/75 rounded-t-sm"
            />
          ))}
        </div>
      </div>
    );
  }
  if (titleLower.includes("meal")) {
    return (
      <div className="w-full h-44 bg-gradient-to-br from-[#F3F5F4] to-[#A7F3D0]/50 p-4 rounded-t-xl flex flex-col justify-between relative overflow-hidden border-b border-emerald-900/10">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#064E3B]">Meal Finder</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#008C65]/15 text-[#064E3B] font-semibold">
            Search & Details UI
          </span>
        </div>
        <div className="bg-white rounded-lg p-2 shadow-sm border border-emerald-900/10 flex items-center gap-2">
          <div className="w-3 h-3 rounded-full border-2 border-[#008C65]" />
          <div className="h-2 w-28 bg-[#F3F5F4] rounded" />
          <div
            className="ml-auto px-2 py-1 rounded text-[9px] text-white font-medium"
            style={{ backgroundColor: accent }}
          >
            Search
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((k) => (
            <div
              key={k}
              className="bg-white rounded-lg p-2 shadow-sm border border-emerald-900/5"
            >
              <div className="h-8 rounded bg-[#A7F3D0]/50 mb-1.5" />
              <div className="h-1.5 w-3/4 bg-[#252B2A]/20 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="w-full h-44 bg-gradient-to-br from-[#252B2A] to-[#064E3B] p-4 rounded-t-xl flex flex-col justify-between text-white">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold tracking-wide text-[#A7F3D0]">
          TechShop
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/15">
          Responsive Storefront
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 my-1">
        <div className="bg-white/10 rounded-lg p-2.5">
          <div className="h-7 rounded bg-[#A7F3D0]/30 mb-1.5" />
          <div className="h-1.5 w-2/3 bg-white/50 rounded mb-1" />
          <div className="h-1.5 w-1/3 bg-[#A7F3D0] rounded" />
        </div>
        <div className="bg-white/10 rounded-lg p-2.5">
          <div className="h-7 rounded bg-[#A7F3D0]/30 mb-1.5" />
          <div className="h-1.5 w-3/4 bg-white/50 rounded mb-1" />
          <div className="h-1.5 w-1/3 bg-[#A7F3D0] rounded" />
        </div>
      </div>
      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
        <div className="h-full w-2/3 bg-[#A7F3D0] rounded-full" />
      </div>
    </div>
  );
};

export default function App({ initialWelcomeMessage }) {
  // Load persisted data or fall back to Kodige Mounika's default resume data
  const [data, setData] = useState(DEFAULT_PORTFOLIO_DATA);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const portfolioRequest = useRef(false);

  // View routing: 'portfolio' | 'admin-login' | 'admin-dashboard'
  const [view, setView] = useState(
    window.__PAGE__ === "admin" ? "admin-login" : "portfolio",
  );
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [projectFilter, setProjectFilter] = useState("All");

  // Admin Login Form
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Admin Dashboard tab
  const [adminTab, setAdminTab] = useState("overview");
  const [landingDraft, setLandingDraft] = useState(
    DEFAULT_PORTFOLIO_DATA.landingPageSettings,
  );
  const [landingDraftDirty, setLandingDraftDirty] = useState(false);
  const [landingResumeDraft, setLandingResumeDraft] = useState(
    DEFAULT_PORTFOLIO_DATA.resumeFile,
  );
  const [landingResumeDirty, setLandingResumeDirty] = useState(false);
  const [welcomeDraft, setWelcomeDraft] = useState(
    DEFAULT_PORTFOLIO_DATA.welcomeMessageSettings,
  );
  const [welcomeDraftDirty, setWelcomeDraftDirty] = useState(false);
  const [landingSaveFeedback, setLandingSaveFeedback] = useState({
    status: "idle",
    message: "",
  });
  const [welcomeSaveFeedback, setWelcomeSaveFeedback] = useState({
    status: "idle",
    message: "",
  });
  const [pendingSaveCount, setPendingSaveCount] = useState(0);
  const [previewMode, setPreviewMode] = useState(null);
  const portfolioSaver = useRef(null);
  if (!portfolioSaver.current) {
    portfolioSaver.current = createPortfolioSaver({
      fetchImpl: (url, options) => fetch(url, options),
      maxBytes: MAX_PORTFOLIO_PAYLOAD_BYTES,
      onPendingChange: (change) =>
        setPendingSaveCount((count) => Math.max(0, count + change)),
      onUnauthorized: () => {
        setIsAdminAuth(false);
        setLoginError("Your Admin session expired. Sign in again and retry.");
        setView("admin-login");
      },
      onRequestError: (error) =>
        console.error("Portfolio save request failed:", error),
    });
  }

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const loadPortfolio = async () => {
    if (portfolioRequest.current) return;
    portfolioRequest.current = true;
    setLoadError(false);
    try {
      const response = await fetch("/api/portfolio");
      if (!response.ok) throw new Error("Portfolio request failed");
      let saved = await response.json();
      const admin = window.__PAGE__ === "admin";
      if (!saved && admin)
        saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved && !admin)
        throw new Error("Portfolio response did not contain data");
      let next = normalizePortfolioData(saved);
      const mode = localStorage.getItem("theme");
      if (!admin && mode)
        next = {
          ...next,
          theme: { ...next.theme, darkMode: mode === "dark" },
        };
      portfolioSaver.current.markSaved(next);
      setData(next);
      setLandingDraft(next.landingPageSettings);
      setLandingResumeDraft(next.resumeFile);
      setWelcomeDraft(next.welcomeMessageSettings);
      setLandingDraftDirty(false);
      setLandingResumeDirty(false);
      setWelcomeDraftDirty(false);
      setLandingSaveFeedback({ status: "idle", message: "" });
      setWelcomeSaveFeedback({ status: "idle", message: "" });
      setLoaded(true);
      if (admin && (await (await fetch("/api/session")).json()).ok) {
        setIsAdminAuth(true);
        setView("admin-dashboard");
      }
    } catch (e) {
      if (window.__PAGE__ === "admin") {
        showToast("Could not load saved data. Refresh to try again.", "info");
      } else {
        setLoadError(true);
      }
    } finally {
      portfolioRequest.current = false;
    }
  };

  useEffect(() => {
    loadPortfolio();
  }, []);

  const savePortfolioData = (snapshot, force = false) =>
    portfolioSaver.current.save(snapshot, { force });

  const save = async (notify, snapshot = data, force = notify) => {
    const result = await savePortfolioData(snapshot, force);
    if (notify) {
      showToast(
        result.ok ? "Saved and published" : result.error,
        result.ok ? "success" : "info",
      );
    } else if (!result.ok) {
      showToast(result.error, "info");
    }
    return result;
  };

  useEffect(() => {
    if (!loaded || view !== "admin-dashboard") return;
    if (portfolioSaver.current.isSaved(data)) return;
    const t = setTimeout(() => {
      save(false, data);
    }, 700);
    return () => clearTimeout(t);
  }, [data]);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    if (!landingDraftDirty) setLandingDraft(data.landingPageSettings);
    if (!landingResumeDirty) setLandingResumeDraft(data.resumeFile);
    if (!welcomeDraftDirty)
      setWelcomeDraft(data.welcomeMessageSettings);
  }, [
    data.landingPageSettings,
    data.resumeFile,
    data.welcomeMessageSettings,
    landingDraftDirty,
    landingResumeDirty,
    welcomeDraftDirty,
  ]);

  const accent = data.theme.primaryColor || "#008C65";
  const dark = data.theme.darkMode;

  // Color tokens strictly following Emerald Green & White (zero red/pure black)
  const bgMain = dark
    ? "bg-[#0a1222] text-[#F3F5F4]"
    : "bg-[#FFFFFF] text-[#252B2A]";
  const bgAlt = dark ? "bg-[#0f1b2d]/80" : "bg-[#F3F5F4]/80";
  const cardBg = dark
    ? "glass bg-[#16221F]/80 border border-[#243B34] text-[#F3F5F4]"
    : "glass bg-white/80 border border-[#E2E8E5] text-[#252B2A]";
  const textMuted = dark ? "text-[#A7C4BC]" : "text-[#4B5855]";
  const navBg = dark
    ? "bg-[#0F1715]/90 border-b border-[#243B34]"
    : "bg-[#FFFFFF]/90 border-b border-[#E2E8E5]";
  const adminFieldClass = dark
    ? "w-full px-3 py-2 rounded-lg border bg-[#0F1715] border-[#243B34] text-white"
    : "w-full px-3 py-2 rounded-lg border bg-[#F3F5F4] border-[#D1DBD6] text-[#252B2A]";
  const isSettingsTab = ["landingSettings", "welcomeSettings"].includes(
    adminTab,
  );
  const activeSettingsFeedback =
    adminTab === "landingSettings"
      ? landingSaveFeedback
      : welcomeSaveFeedback;

  const toggleDarkMode = () => {
    localStorage.setItem("theme", dark ? "light" : "dark");
    setData((prev) => ({
      ...prev,
      theme: { ...prev.theme, darkMode: !prev.theme.darkMode },
    }));
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleDownloadResume = () => {
    const a = document.createElement("a");
    a.href = data.resumeFile?.fileData || RESUME_PDF;
    a.download = data.resumeFile?.fileName || "Kodige_Mounika_Resume.pdf";
    a.click();
    showToast("Downloading resume...");
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (
      !contactForm.name.trim() ||
      !contactForm.email.trim() ||
      !contactForm.message.trim()
    ) {
      showToast("Please fill out all fields before sending.", "info");
      return;
    }
    const body = `${contactForm.message}\n\nFrom: ${contactForm.name} (${contactForm.email})`;
    window.location.href = `mailto:${data.personal.email}?subject=${encodeURIComponent("Portfolio enquiry")}&body=${encodeURIComponent(body)}`;
    showToast("Opening your email app. Press send there.");
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: loginEmail, password: loginPassword }),
    }).catch(() => null);
    if (!res?.ok)
      return setLoginError(
        (await res?.json().catch(() => null))?.error || "Sign in failed.",
      );
    setLoginPassword("");
    setLoginError("");
    setIsAdminAuth(true);
    setView("admin-dashboard");
  };

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    setIsAdminAuth(false);
    setView("admin-login");
  };

  const handleFileUpload = (file, callback) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => callback(ev.target.result, file.name);
    reader.onerror = () => showToast("The selected file could not be read.", "info");
    reader.readAsDataURL(file);
  };

  const uploadSettingImage = async (
    file,
    field,
    setDraft,
    setDirty,
    setFeedback,
  ) => {
    if (!file) return;
    try {
      const photo = await compressImageFile(file);
      setDraft((prev) => ({ ...prev, [field]: photo }));
      setDirty(true);
      setFeedback({ status: "idle", message: "" });
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "The image could not be uploaded.",
        "info",
      );
    }
  };

  const uploadLandingResume = (file) => {
    if (!file) return;
    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      showToast("Choose a PDF resume file.", "info");
      return;
    }
    if (file.size > MAX_RESUME_FILE_BYTES) {
      showToast("Choose a resume PDF smaller than 4 MB.", "info");
      return;
    }
    handleFileUpload(file, (fileData, fileName) => {
      setLandingResumeDraft({
        ...data.resumeFile,
        fileData,
        fileName,
        updatedAt: new Date().toISOString(),
      });
      setLandingResumeDirty(true);
      setLandingSaveFeedback({ status: "idle", message: "" });
    });
  };

  const updateLandingDraft = (field, value) => {
    setLandingDraft((prev) => ({ ...prev, [field]: value }));
    setLandingDraftDirty(true);
    setLandingSaveFeedback({ status: "idle", message: "" });
  };

  const updateWelcomeDraft = (field, value) => {
    setWelcomeDraft((prev) => ({ ...prev, [field]: value }));
    setWelcomeDraftDirty(true);
    setWelcomeSaveFeedback({ status: "idle", message: "" });
  };

  const commitLandingSettings = async () => {
    if (landingSaveFeedback.status === "saving") return;
    setLandingSaveFeedback({ status: "saving", message: "Saving..." });
    const landingSettings = { ...landingDraft };
    const resumeFile = landingResumeDirty
      ? { ...landingResumeDraft }
      : data.resumeFile;
    const next = {
      ...data,
      landingPageSettings: landingSettings,
      resumeFile,
    };
    const result = await savePortfolioData(next, true);
    if (!result.ok) {
      setLandingSaveFeedback({ status: "error", message: result.error });
      return;
    }

    setData((current) => ({
      ...current,
      landingPageSettings: landingSettings,
      ...(landingResumeDirty ? { resumeFile } : {}),
    }));
    setLandingDraftDirty(false);
    if (landingResumeDirty) setLandingResumeDirty(false);
    setPreviewMode(null);
    setLandingSaveFeedback({
      status: "success",
      message: "Changes saved successfully!",
    });
  };

  const commitWelcomeSettings = async () => {
    if (welcomeSaveFeedback.status === "saving") return;
    setWelcomeSaveFeedback({ status: "saving", message: "Saving..." });
    const welcomeSettings = { ...welcomeDraft };
    const next = {
      ...data,
      welcomeMessageSettings: welcomeSettings,
    };
    const result = await savePortfolioData(next, true);
    if (!result.ok) {
      setWelcomeSaveFeedback({ status: "error", message: result.error });
      return;
    }

    setData((current) => ({
      ...current,
      welcomeMessageSettings: welcomeSettings,
    }));
    setWelcomeDraftDirty(false);
    setPreviewMode(null);
    setWelcomeSaveFeedback({
      status: "success",
      message: "Changes saved successfully!",
    });
  };

  const resetToDefaults = () => {
    setData(DEFAULT_PORTFOLIO_DATA);
    setLandingDraft(DEFAULT_PORTFOLIO_DATA.landingPageSettings);
    setLandingResumeDraft(DEFAULT_PORTFOLIO_DATA.resumeFile);
    setWelcomeDraft(DEFAULT_PORTFOLIO_DATA.welcomeMessageSettings);
    setLandingDraftDirty(false);
    setLandingResumeDirty(false);
    setWelcomeDraftDirty(false);
    setLandingSaveFeedback({ status: "idle", message: "" });
    setWelcomeSaveFeedback({ status: "idle", message: "" });
    showToast("Portfolio reset to resume defaults.");
  };

  const skillCategories = [
    "Frontend",
    "Backend",
    "Database",
    "Tools",
    "Familiar with",
  ];
  const getCategoryIcon = (cat) => {
    switch (cat) {
      case "Frontend":
        return <Layout className="w-5 h-5" />;
      case "Backend":
        return <Server className="w-5 h-5" />;
      case "Database":
        return <Database className="w-5 h-5" />;
      case "Tools":
        return <Wrench className="w-5 h-5" />;
      default:
        return <Code2 className="w-5 h-5" />;
    }
  };

  const initials = data.personal.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const filteredProjects =
    projectFilter === "All"
      ? data.projects
      : data.projects.filter((p) => p.category === projectFilter);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" },
  ].filter((item) => data.sectionsVisible[item.id] !== false);

  // Toast Component
  const ToastBanner = () =>
    toast ? (
      <div
        className="toast fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-xl shadow-xl border text-white transition-all duration-300"
        style={{ backgroundColor: "#064E3B", borderColor: "#A7F3D0" }}
      >
        <CheckCircle2 className="w-5 h-5 text-[#A7F3D0]" />
        <span className="text-sm font-medium">{toast.message}</span>
      </div>
    ) : null;

  const SettingsSaveFeedback = ({ feedback }) => {
    if (feedback.status === "idle") return null;
    const colorClass =
      feedback.status === "success"
        ? dark
          ? "border-emerald-700 bg-emerald-950/50 text-emerald-200"
          : "border-emerald-200 bg-emerald-50 text-emerald-800"
        : feedback.status === "error"
          ? dark
            ? "border-red-800 bg-red-950/40 text-red-200"
            : "border-red-200 bg-red-50 text-red-800"
          : dark
            ? "border-[#243B34] bg-[#0F1715] text-[#A7F3D0]"
            : "border-[#D1DBD6] bg-white text-[#064E3B]";
    return (
      <div
        role={feedback.status === "error" ? "alert" : "status"}
        aria-live="polite"
        className={`flex items-center gap-2 rounded-xl border px-3.5 py-3 text-sm font-medium ${colorClass}`}
      >
        {feedback.status === "saving" && (
          <RefreshCw className="h-4 w-4 shrink-0 animate-spin" />
        )}
        {feedback.message}
      </div>
    );
  };

  if (view === "admin-dashboard" && isAdminAuth && previewMode) {
    return (
      <div className="fixed inset-0 z-[1100] overflow-auto bg-black">
        <button
          type="button"
          onClick={() => setPreviewMode(null)}
          className="fixed right-4 top-4 z-[1101] flex items-center gap-2 rounded-xl bg-[#064E3B] px-4 py-2 text-sm font-semibold text-white shadow-lg"
        >
          <X className="h-4 w-4" /> Back to settings
        </button>
        {previewMode === "landing" ? (
          <LandingPage
            settings={landingDraft}
            resumeFile={
              landingResumeDirty ? landingResumeDraft : data.resumeFile
            }
            onExplore={() => setPreviewMode(null)}
          />
        ) : (
          <WelcomeMessage
            photo={welcomeDraft.photo || undefined}
            heading={welcomeDraft.heading}
            subtitle={welcomeDraft.subtitle}
          />
        )}
      </div>
    );
  }

  // ==========================
  // ADMIN LOGIN VIEW
  // ==========================
  if (view === "admin-login") {
    return (
      <div
        className={`adm min-h-screen flex items-center justify-center p-4 transition-colors ${bgAlt}`}
      >
        <ToastBanner />
        <div className={`w-full max-w-md rounded-2xl shadow-xl p-8 ${cardBg}`}>
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => window.location.assign("/")}
              className={`text-sm font-medium flex items-center gap-1 hover:underline ${textMuted}`}
            >
              ← Back to Portfolio
            </button>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg border border-emerald-900/15 hover:bg-emerald-500/10"
              aria-label="Toggle theme"
            >
              {dark ? (
                <Sun className="w-4 h-4 text-[#A7F3D0]" />
              ) : (
                <Moon className="w-4 h-4 text-[#064E3B]" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-md"
              style={{ backgroundColor: accent }}
            >
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Admin Portal Login</h1>
              <p className={`text-xs ${textMuted}`}>
                Manage {data.personal.name}'s Portfolio
              </p>
            </div>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="Admin email"
                className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 ${
                  dark
                    ? "bg-[#0F1715] border-[#243B34] text-white focus:ring-[#A7F3D0]"
                    : "bg-[#F3F5F4] border-[#D1DBD6] text-[#252B2A] focus:ring-[#008C65]"
                }`}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter password"
                className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 ${
                  dark
                    ? "bg-[#0F1715] border-[#243B34] text-white focus:ring-[#A7F3D0]"
                    : "bg-[#F3F5F4] border-[#D1DBD6] text-[#252B2A] focus:ring-[#008C65]"
                }`}
                required
              />
            </div>

            {loginError && (
              <div className="p-3 rounded-xl text-xs font-medium bg-[#064E3B]/10 text-[#064E3B] dark:bg-[#A7F3D0]/15 dark:text-[#A7F3D0] border border-[#008C65]/30">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl font-semibold text-white shadow-md hover:opacity-95 transition flex items-center justify-center gap-2"
              style={{ backgroundColor: accent }}
            >
              <Lock className="w-4 h-4" /> Sign In to Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ==========================
  // ADMIN DASHBOARD VIEW
  // ==========================
  if (view === "admin-dashboard" && isAdminAuth) {
    const adminMenu = [
      { id: "overview", label: "Overview", icon: LayoutDashboard },
      { id: "landingSettings", label: "Landing Page Settings", icon: Layout },
      {
        id: "welcomeSettings",
        label: "Welcome Message Settings",
        icon: Sparkles,
      },
      { id: "personal", label: "Profile", icon: User },
      { id: "about", label: "About", icon: Terminal },
      { id: "social", label: "Social Links", icon: Github },
      { id: "contact", label: "Contact Info", icon: Mail },
      { id: "theme", label: "Theme", icon: Sun },
      { id: "skills", label: "Skills Manager", icon: Code2 },
      { id: "experience", label: "Experience", icon: Briefcase },
      { id: "projects", label: "Projects Manager", icon: Layers },
      { id: "education", label: "Education", icon: GraduationCap },
      { id: "certs", label: "Certs & Resume", icon: FileText },
      { id: "sections", label: "Section Visibility", icon: Sliders },
    ];

    const addSkill = () => {
      setData((prev) => ({
        ...prev,
        skills: [
          ...prev.skills,
          {
            id: "s_" + Date.now(),
            name: "New Skill",
            category: "Frontend",
            level: 75,
          },
        ],
      }));
      showToast("Added new skill. Edit details below!");
    };

    const addProject = () => {
      setData((prev) => ({
        ...prev,
        projects: [
          {
            id: "p_" + Date.now(),
            title: "New Project",
            category: "Full Stack",
            description:
              "Describe your project features, architecture, and impact.",
            technologies: ["React.js", "Tailwind CSS"],
            githubLabel: "Mounika1522",
            githubUrl: "https://github.com/Mounika1522",
            liveUrl: "#",
            screenshot: null,
          },
          ...prev.projects,
        ],
      }));
      showToast("New project added!");
    };

    const addExperience = () => {
      setData((prev) => ({
        ...prev,
        experience: [
          {
            id: "exp_" + Date.now(),
            company: "Company Name",
            role: "Software Developer",
            duration: "Month Year – Present",
            responsibilities: ["Key responsibility or achievement"],
            technologies: ["React.js", "Node.js"],
          },
          ...prev.experience,
        ],
      }));
      showToast("New experience entry added!");
    };

    const addEducation = () => {
      setData((prev) => ({
        ...prev,
        education: [
          ...prev.education,
          {
            id: "ed_" + Date.now(),
            qualification: "Degree / Course",
            institution: "Institution Name",
            year: "2026",
            score: "Percentage / CGPA",
            notes: "",
          },
        ],
      }));
      showToast("Education entry added!");
    };

    const addCertification = () => {
      setData((prev) => ({
        ...prev,
        certifications: [
          ...prev.certifications,
          {
            id: "c_" + Date.now(),
            name: "New Certification",
            issuer: "Issuing Organization",
            fileData: null,
            fileName: null,
          },
        ],
      }));
      showToast("Certification added!");
    };

    return (
      <div
        className={`adm min-h-screen flex flex-col lg:flex-row transition-colors ${bgAlt}`}
      >
        <ToastBanner />

        {pendingDelete && (
          <div
            className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4"
            role="dialog"
            aria-modal="true"
          >
            <div
              className={`modal p-6 rounded-2xl max-w-sm w-full space-y-4 ${cardBg}`}
            >
              <p>Delete “{pendingDelete.title}”?</p>
              <div className="flex gap-3">
                <button
                  className="px-4 py-2 rounded-xl bg-teal-700 text-white"
                  onClick={() => {
                    setData((prev) => ({
                      ...prev,
                      projects: prev.projects.filter(
                        (p) => p.id !== pendingDelete.id,
                      ),
                    }));
                    setPendingDelete(null);
                  }}
                >
                  Delete
                </button>
                <button
                  className="px-4 py-2 rounded-xl border"
                  onClick={() => setPendingDelete(null)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Sidebar */}
        <aside
          className={`w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r ${
            dark
              ? "bg-[#0F1715] border-[#243B34]"
              : "bg-[#FFFFFF] border-[#E2E8E5]"
          }`}
        >
          <div className="p-5 flex items-center justify-between border-b border-emerald-900/10">
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                style={{ backgroundColor: accent }}
              >
                {initials}
              </div>
              <div>
                <div className="font-bold text-sm">Admin CMS</div>
                <div className={`text-[11px] ${textMuted}`}>
                  Live Persistence
                </div>
              </div>
            </div>
            <button
              onClick={toggleDarkMode}
              disabled={pendingSaveCount > 0}
              className="p-2 rounded-lg hover:bg-emerald-500/10"
            >
              {dark ? (
                <Sun className="w-4 h-4 text-[#A7F3D0]" />
              ) : (
                <Moon className="w-4 h-4 text-[#064E3B]" />
              )}
            </button>
          </div>

          <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            {adminMenu.map((item) => {
              const Icon = item.icon;
              const active = adminTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setAdminTab(item.id)}
                  disabled={pendingSaveCount > 0}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition ${
                    active
                      ? "text-white shadow-sm"
                      : dark
                        ? "text-[#A7C4BC] hover:bg-[#16221F]"
                        : "text-[#252B2A] hover:bg-[#F3F5F4]"
                  } disabled:cursor-not-allowed disabled:opacity-60`}
                  style={active ? { backgroundColor: accent } : undefined}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-emerald-900/10 flex flex-row lg:flex-col gap-2">
            <button
              onClick={() => window.location.assign("/")}
              disabled={pendingSaveCount > 0}
              className="flex-1 py-2.5 px-3 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 shadow-sm hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
              style={{ backgroundColor: "#064E3B" }}
            >
              <Eye className="w-4 h-4" /> View Live Portfolio
            </button>
            <button
              onClick={handleLogout}
              disabled={pendingSaveCount > 0}
              className={`py-2 px-3 rounded-xl text-sm font-medium border flex items-center justify-center gap-2 ${
                dark
                  ? "border-[#243B34] hover:bg-[#16221F]"
                  : "border-[#D1DBD6] hover:bg-[#F3F5F4]"
              } disabled:cursor-not-allowed disabled:opacity-60`}
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </aside>

        {/* Main Admin Content */}
        <main className="flex-1 p-5 sm:p-8 max-w-5xl mx-auto w-full">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold capitalize">
                {adminMenu.find((m) => m.id === adminTab)?.label}
              </h1>
              <p className={`text-sm ${textMuted}`}>
                All edits automatically save to your portfolio and reflect
                live.
              </p>
            </div>
            <button
              onClick={() => {
                if (adminTab === "landingSettings") {
                  commitLandingSettings();
                } else if (adminTab === "welcomeSettings") {
                  commitWelcomeSettings();
                } else {
                  save(true);
                }
              }}
              disabled={
                pendingSaveCount > 0 ||
                (isSettingsTab && activeSettingsFeedback.status === "saving")
              }
              aria-busy={pendingSaveCount > 0}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-white flex items-center gap-2 shadow-sm disabled:cursor-not-allowed disabled:opacity-70"
              style={{ backgroundColor: accent }}
            >
              {pendingSaveCount > 0 ||
              (isSettingsTab && activeSettingsFeedback.status === "saving") ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" /> Saving...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" /> Save & Publish
                </>
              )}
            </button>
          </div>

          {/* OVERVIEW */}
          {adminTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  {
                    label: "Technical Skills",
                    value: data.skills.length,
                    icon: Code2,
                  },
                  {
                    label: "Projects",
                    value: data.projects.length,
                    icon: Layers,
                  },
                  {
                    label: "Experience Roles",
                    value: data.experience.length,
                    icon: Briefcase,
                  },
                  {
                    label: "Certifications",
                    value: data.certifications.length,
                    icon: Award,
                  },
                ].map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={idx}
                      className={`p-5 rounded-2xl shadow-sm ${cardBg}`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className={`text-xs font-medium ${textMuted}`}>
                          {stat.label}
                        </span>
                        <Icon
                          className="w-4 h-4"
                          style={{ color: dark ? "#A7F3D0" : accent }}
                        />
                      </div>
                      <div className="text-3xl font-bold">{stat.value}</div>
                    </div>
                  );
                })}
              </div>

              <div
                className={`p-6 rounded-2xl shadow-sm ${cardBg} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4`}
              >
                <div>
                  <h2 className="text-lg font-bold mb-1">
                    Active Portfolio Status
                  </h2>
                  <p className={`text-sm ${textMuted}`}>
                    Theme:{" "}
                    <span className="font-semibold">
                      {dark ? "Dark Forest Mode" : "Emerald Light Mode"}
                    </span>{" "}
                    • Accent:{" "}
                    <span className="font-mono font-semibold">{accent}</span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={resetToDefaults}
                    className="px-4 py-2 rounded-xl text-sm font-medium border border-[#008C65]/40 hover:bg-emerald-500/10 flex items-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" /> Reset to Resume Defaults
                  </button>
                  <button
                    onClick={() => window.location.assign("/")}
                    className="px-4 py-2 rounded-xl text-sm font-semibold text-white flex items-center gap-2"
                    style={{ backgroundColor: accent }}
                  >
                    <ArrowUpRight className="w-4 h-4" /> Open Live Site
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* LANDING PAGE SETTINGS */}
          {adminTab === "landingSettings" && (
            <section className={`p-6 rounded-2xl shadow-sm space-y-6 ${cardBg}`}>
              <p className={`text-sm ${textMuted}`}>
                These settings affect only the public landing page. Resume
                changes also update the existing portfolio resume download.
              </p>
              <SettingsSaveFeedback feedback={landingSaveFeedback} />
              <div className="grid gap-5 md:grid-cols-2">
                <label className="space-y-2 text-sm font-medium">
                  <span>Name</span>
                  <input
                    value={landingDraft.name}
                    onChange={(e) => updateLandingDraft("name", e.target.value)}
                    disabled={landingSaveFeedback.status === "saving"}
                    className={adminFieldClass}
                  />
                </label>
                <label className="space-y-2 text-sm font-medium">
                  <span>Explore button text</span>
                  <input
                    value={landingDraft.exploreButtonText}
                    onChange={(e) =>
                      updateLandingDraft("exploreButtonText", e.target.value)
                    }
                    disabled={landingSaveFeedback.status === "saving"}
                    className={adminFieldClass}
                  />
                </label>
                <label className="space-y-2 text-sm font-medium md:col-span-2">
                  <span>Tagline</span>
                  <textarea
                    rows={2}
                    value={landingDraft.tagline}
                    onChange={(e) => updateLandingDraft("tagline", e.target.value)}
                    disabled={landingSaveFeedback.status === "saving"}
                    className={adminFieldClass}
                  />
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-emerald-900/10 pt-5">
                {landingDraft.profilePhoto ? (
                  <img
                    src={landingDraft.profilePhoto}
                    alt="Landing page profile preview"
                    className="h-20 w-20 rounded-full border object-cover"
                  />
                ) : (
                  <div className="grid h-20 w-20 place-items-center rounded-full bg-[#008C65] text-xl font-bold text-white">
                    KM
                  </div>
                )}
                <div className="space-y-2">
                  <p className="text-sm font-semibold">Landing page photo</p>
                  <label
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold text-white"
                    style={{ backgroundColor: accent }}
                  >
                    <Upload className="h-3.5 w-3.5" /> Upload photo
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      className="hidden"
                      disabled={landingSaveFeedback.status === "saving"}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = "";
                        uploadSettingImage(
                          file,
                          "profilePhoto",
                          setLandingDraft,
                          setLandingDraftDirty,
                          setLandingSaveFeedback,
                        );
                      }}
                    />
                  </label>
                  <p className={`text-xs ${textMuted}`}>
                    Photos are compressed before being stored.
                  </p>
                </div>
              </div>

              <div className="space-y-3 border-t border-emerald-900/10 pt-5">
                <div>
                  <p className="text-sm font-semibold">Resume PDF</p>
                  <p className={`text-xs ${textMuted}`}>
                    {landingResumeDraft?.fileData
                      ? `Current file: ${landingResumeDraft.fileName}`
                      : "Using the default resume until a PDF is uploaded."}
                  </p>
                </div>
                <label
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold text-white"
                  style={{ backgroundColor: accent }}
                >
                  <Upload className="h-3.5 w-3.5" /> Upload or replace resume
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    className="hidden"
                    disabled={landingSaveFeedback.status === "saving"}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      e.target.value = "";
                      uploadLandingResume(file);
                    }}
                  />
                </label>
                <p className={`text-xs ${textMuted}`}>
                  PDF files must be 4 MB or smaller. The latest upload is also
                  used by the existing portfolio resume download.
                </p>
              </div>

              <div className="flex justify-end border-t border-emerald-900/10 pt-5">
                <button
                  type="button"
                  onClick={() => setPreviewMode("landing")}
                  className="rounded-xl border border-[#008C65]/40 px-4 py-2 text-sm font-semibold hover:bg-emerald-500/10"
                >
                  Preview landing page
                </button>
              </div>
            </section>
          )}

          {/* WELCOME MESSAGE SETTINGS */}
          {adminTab === "welcomeSettings" && (
            <section className={`p-6 rounded-2xl shadow-sm space-y-6 ${cardBg}`}>
              <p className={`text-sm ${textMuted}`}>
                These settings affect only the welcome message shown while the
                latest portfolio data is loading.
              </p>
              <SettingsSaveFeedback feedback={welcomeSaveFeedback} />
              <div className="grid gap-5">
                <label className="space-y-2 text-sm font-medium">
                  <span>Welcome heading</span>
                  <input
                    value={welcomeDraft.heading}
                    onChange={(e) =>
                      updateWelcomeDraft("heading", e.target.value)
                    }
                    disabled={welcomeSaveFeedback.status === "saving"}
                    className={adminFieldClass}
                  />
                </label>
                <label className="space-y-2 text-sm font-medium">
                  <span>Welcome subtitle</span>
                  <textarea
                    rows={2}
                    value={welcomeDraft.subtitle}
                    onChange={(e) =>
                      updateWelcomeDraft("subtitle", e.target.value)
                    }
                    disabled={welcomeSaveFeedback.status === "saving"}
                    className={adminFieldClass}
                  />
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-emerald-900/10 pt-5">
                {welcomeDraft.photo ? (
                  <img
                    src={welcomeDraft.photo}
                    alt="Welcome screen photo preview"
                    className="h-20 w-20 rounded-full border object-cover"
                  />
                ) : (
                  <div className="grid h-20 w-20 place-items-center rounded-full bg-[#008C65] text-xl font-bold text-white">
                    KM
                  </div>
                )}
                <div className="space-y-2">
                  <p className="text-sm font-semibold">Welcome screen photo</p>
                  <label
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold text-white"
                    style={{ backgroundColor: accent }}
                  >
                    <Upload className="h-3.5 w-3.5" /> Upload photo
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      className="hidden"
                      disabled={welcomeSaveFeedback.status === "saving"}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = "";
                        uploadSettingImage(
                          file,
                          "photo",
                          setWelcomeDraft,
                          setWelcomeDraftDirty,
                          setWelcomeSaveFeedback,
                        );
                      }}
                    />
                  </label>
                  <p className={`text-xs ${textMuted}`}>
                    Photos are compressed before being stored.
                  </p>
                </div>
              </div>

              <div className="flex justify-end border-t border-emerald-900/10 pt-5">
                <button
                  type="button"
                  onClick={() => setPreviewMode("welcome")}
                  className="rounded-xl border border-[#008C65]/40 px-4 py-2 text-sm font-semibold hover:bg-emerald-500/10"
                >
                  Preview welcome message
                </button>
              </div>
            </section>
          )}

          {/* PERSONAL & THEME */}
          {["personal", "about", "social", "contact", "theme"].includes(
            adminTab,
          ) && (
            <div className={`p-6 rounded-2xl shadow-sm space-y-5 ${cardBg}`}>
              <div
                className={`${adminTab === "personal" ? "flex" : "hidden"} flex-wrap items-center gap-4 pb-5 border-b border-emerald-900/10`}
              >
                {data.personal.profilePhoto ? (
                  <img
                    src={data.personal.profilePhoto}
                    alt="Profile"
                    className="w-20 h-20 rounded-2xl object-cover border-2"
                    style={{ borderColor: accent }}
                  />
                ) : (
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-bold"
                    style={{ backgroundColor: accent }}
                  >
                    {initials}
                  </div>
                )}
                <div className="space-y-2">
                  <div className="text-sm font-semibold">Profile Photo</div>
                  <div className="flex flex-wrap gap-2">
                    <label
                      className="px-3.5 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer flex items-center gap-1.5"
                      style={{ backgroundColor: accent }}
                    >
                      <Upload className="w-3.5 h-3.5" /> Upload Photo
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(e.target.files[0], (url) => {
                            setData((prev) => ({
                              ...prev,
                              personal: { ...prev.personal, profilePhoto: url },
                            }));
                            showToast("Profile photo updated!");
                          })
                        }
                      />
                    </label>
                    {data.personal.profilePhoto && (
                      <button
                        onClick={() =>
                          setData((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, profilePhoto: null },
                          }))
                        }
                        className="px-3.5 py-2 rounded-xl text-xs font-medium border border-emerald-900/20"
                      >
                        Remove Photo
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { key: "name", label: "Full Name" },
                  { key: "title", label: "Professional Title" },
                  { key: "email", label: "Email Address" },
                  { key: "phone", label: "Phone Number" },
                  { key: "linkedinHandle", label: "LinkedIn Handle" },
                  { key: "githubHandle", label: "GitHub Handle" },
                  { key: "githubUrl", label: "GitHub URL" },
                  { key: "linkedinUrl", label: "LinkedIn URL (optional)" },
                  { key: "location", label: "Location" },
                ]
                  .filter(
                    (f) =>
                      (({
                        name: "personal",
                        title: "personal",
                        email: "contact",
                        phone: "contact",
                        location: "contact",
                      })[f.key] || "social") === adminTab,
                  )
                  .map((field) => (
                    <div key={field.key}>
                      <label className="block text-xs font-semibold mb-1.5">
                        {field.label}
                      </label>
                      <input
                        type="text"
                        value={data.personal[field.key] || ""}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            personal: {
                              ...prev.personal,
                              [field.key]: e.target.value,
                            },
                          }))
                        }
                        className={`w-full px-3.5 py-2 rounded-xl border text-sm ${
                          dark
                            ? "bg-[#0F1715] border-[#243B34] text-white"
                            : "bg-[#F3F5F4] border-[#D1DBD6]"
                        }`}
                      />
                    </div>
                  ))}
              </div>

              <div hidden={adminTab !== "about"}>
                <label className="block text-xs font-semibold mb-1.5">
                  Professional Summary
                </label>
                <textarea
                  rows={4}
                  value={data.personal.summary}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, summary: e.target.value },
                    }))
                  }
                  className={`w-full px-3.5 py-2 rounded-xl border text-sm ${
                    dark
                      ? "bg-[#0F1715] border-[#243B34] text-white"
                      : "bg-[#F3F5F4] border-[#D1DBD6]"
                  }`}
                />
              </div>

              <div hidden={adminTab !== "about"}>
                <label className="block text-xs font-semibold mb-1.5">
                  Career Objective
                </label>
                <textarea
                  rows={3}
                  value={data.personal.careerObjective}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      personal: {
                        ...prev.personal,
                        careerObjective: e.target.value,
                      },
                    }))
                  }
                  className={`w-full px-3.5 py-2 rounded-xl border text-sm ${
                    dark
                      ? "bg-[#0F1715] border-[#243B34] text-white"
                      : "bg-[#F3F5F4] border-[#D1DBD6]"
                  }`}
                />
              </div>

              <div hidden={adminTab !== "about"}>
                <label className="block text-xs font-semibold mb-1.5">
                  Interests (comma separated)
                </label>
                <input
                  value={data.personal.interests.join(",")}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      personal: {
                        ...prev.personal,
                        interests: e.target.value.split(","),
                      },
                    }))
                  }
                  className={`w-full px-3.5 py-2 rounded-xl border text-sm ${dark ? "bg-[#0F1715] border-[#243B34] text-white" : "bg-[#F3F5F4] border-[#D1DBD6]"}`}
                />
              </div>

              <div
                className={`${adminTab === "theme" ? "flex" : "hidden"} flex-wrap items-center gap-6`}
              >
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Primary Brand Color
                  </label>
                  <div className="flex items-center gap-2">
                    {["#008C65", "#064E3B", "#047857", "#0F766E"].map((col) => (
                      <button
                        key={col}
                        onClick={() =>
                          setData((prev) => ({
                            ...prev,
                            theme: { ...prev.theme, primaryColor: col },
                          }))
                        }
                        className={`w-8 h-8 rounded-full border-2 ${
                          accent === col
                            ? "border-[#252B2A] scale-110"
                            : "border-transparent"
                        }`}
                        style={{ backgroundColor: col }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Theme Mode
                  </label>
                  <button
                    onClick={toggleDarkMode}
                    className="px-4 py-2 rounded-xl text-xs font-semibold border border-[#008C65]/40 flex items-center gap-2"
                  >
                    {dark ? (
                      <Sun className="w-4 h-4 text-[#A7F3D0]" />
                    ) : (
                      <Moon className="w-4 h-4 text-[#064E3B]" />
                    )}
                    {dark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SKILLS MANAGER */}
          {adminTab === "skills" && (
            <div className="space-y-4">
              <button
                onClick={addSkill}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center gap-2"
                style={{ backgroundColor: accent }}
              >
                <Plus className="w-4 h-4" /> Add New Skill
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className={`p-4 rounded-2xl shadow-sm space-y-3 ${cardBg}`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={skill.name}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            skills: prev.skills.map((s) =>
                              s.id === skill.id
                                ? { ...s, name: e.target.value }
                                : s,
                            ),
                          }))
                        }
                        className={`flex-1 px-3 py-1.5 rounded-lg border text-sm font-medium ${
                          dark
                            ? "bg-[#0F1715] border-[#243B34] text-white"
                            : "bg-[#F3F5F4] border-[#D1DBD6]"
                        }`}
                      />
                      <button
                        onClick={() =>
                          setData((prev) => ({
                            ...prev,
                            skills: prev.skills.filter(
                              (s) => s.id !== skill.id,
                            ),
                          }))
                        }
                        className="p-2 rounded-lg border border-emerald-900/15 hover:bg-emerald-500/10"
                        title="Delete skill"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <select
                        value={skill.category}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            skills: prev.skills.map((s) =>
                              s.id === skill.id
                                ? { ...s, category: e.target.value }
                                : s,
                            ),
                          }))
                        }
                        className={`px-2.5 py-1.5 rounded-lg border text-xs ${
                          dark
                            ? "bg-[#0F1715] border-[#243B34] text-white"
                            : "bg-[#F3F5F4] border-[#D1DBD6]"
                        }`}
                      >
                        {skillCategories.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        value={skill.level}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            skills: prev.skills.map((s) =>
                              s.id === skill.id
                                ? { ...s, level: Number(e.target.value) }
                                : s,
                            ),
                          }))
                        }
                        className="flex-1 accent-[#008C65]"
                      />
                      <span className="text-xs font-bold w-9 text-right">
                        {skill.level}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROJECTS MANAGER */}
          {adminTab === "projects" && (
            <div className="space-y-4">
              <button
                onClick={addProject}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center gap-2"
                style={{ backgroundColor: accent }}
              >
                <Plus className="w-4 h-4" /> Add New Project
              </button>
              <div className="space-y-4">
                {data.projects.map((proj) => (
                  <div
                    key={proj.id}
                    className={`p-5 rounded-2xl shadow-sm space-y-3 ${cardBg}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === proj.id
                                ? { ...p, title: e.target.value }
                                : p,
                            ),
                          }))
                        }
                        className={`text-base font-bold px-3 py-1.5 rounded-lg border flex-1 ${
                          dark
                            ? "bg-[#0F1715] border-[#243B34] text-white"
                            : "bg-[#F3F5F4] border-[#D1DBD6]"
                        }`}
                      />
                      <select
                        value={proj.category}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === proj.id
                                ? { ...p, category: e.target.value }
                                : p,
                            ),
                          }))
                        }
                        className={`px-3 py-1.5 rounded-lg border text-xs ${
                          dark
                            ? "bg-[#0F1715] border-[#243B34] text-white"
                            : "bg-[#F3F5F4] border-[#D1DBD6]"
                        }`}
                      >
                        <option value="Full Stack">Full Stack</option>
                        <option value="Frontend">Frontend</option>
                      </select>
                      <button
                        onClick={() => setPendingDelete(proj)}
                        aria-label="Delete project"
                        className="p-2 rounded-lg border border-emerald-900/15"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={proj.description}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          projects: prev.projects.map((p) =>
                            p.id === proj.id
                              ? { ...p, description: e.target.value }
                              : p,
                          ),
                        }))
                      }
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${
                        dark
                          ? "bg-[#0F1715] border-[#243B34] text-white"
                          : "bg-[#F3F5F4] border-[#D1DBD6]"
                      }`}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Technologies (comma separated)"
                        value={proj.technologies.join(",")}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === proj.id
                                ? {
                                    ...p,
                                    technologies: e.target.value.split(","),
                                  }
                                : p,
                            ),
                          }))
                        }
                        className={`px-3 py-1.5 rounded-lg border text-xs ${
                          dark
                            ? "bg-[#0F1715] border-[#243B34] text-white"
                            : "bg-[#F3F5F4] border-[#D1DBD6]"
                        }`}
                      />
                      <input
                        type="text"
                        placeholder="GitHub URL"
                        value={proj.githubUrl}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === proj.id
                                ? { ...p, githubUrl: e.target.value }
                                : p,
                            ),
                          }))
                        }
                        className={`px-3 py-1.5 rounded-lg border text-xs ${
                          dark
                            ? "bg-[#0F1715] border-[#243B34] text-white"
                            : "bg-[#F3F5F4] border-[#D1DBD6]"
                        }`}
                      />
                      <input
                        type="text"
                        placeholder="Live Demo URL"
                        value={proj.liveUrl}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === proj.id
                                ? { ...p, liveUrl: e.target.value }
                                : p,
                            ),
                          }))
                        }
                        className={`px-3 py-1.5 rounded-lg border text-xs ${
                          dark
                            ? "bg-[#0F1715] border-[#243B34] text-white"
                            : "bg-[#F3F5F4] border-[#D1DBD6]"
                        }`}
                      />
                      <label className="px-3 py-1.5 rounded-lg border border-dashed border-[#008C65]/50 text-xs font-medium cursor-pointer flex items-center justify-center gap-1.5">
                        <Upload className="w-3.5 h-3.5" />
                        {proj.screenshot
                          ? "Replace Screenshot"
                          : "Upload Screenshot"}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e.target.files[0], (url) => {
                              setData((prev) => ({
                                ...prev,
                                projects: prev.projects.map((p) =>
                                  p.id === proj.id
                                    ? { ...p, screenshot: url }
                                    : p,
                                ),
                              }));
                              showToast("Project screenshot uploaded!");
                            })
                          }
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EXPERIENCE MANAGER */}
          {adminTab === "experience" && (
            <div className="space-y-4">
              <button
                onClick={addExperience}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center gap-2"
                style={{ backgroundColor: accent }}
              >
                <Plus className="w-4 h-4" /> Add Experience
              </button>
              {data.experience.map((exp) => (
                <div
                  key={exp.id}
                  className={`p-5 rounded-2xl shadow-sm space-y-3 ${cardBg}`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input
                      value={exp.role}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          experience: prev.experience.map((x) =>
                            x.id === exp.id
                              ? { ...x, role: e.target.value }
                              : x,
                          ),
                        }))
                      }
                      className={`px-3 py-2 rounded-lg border text-sm font-semibold ${
                        dark
                          ? "bg-[#0F1715] border-[#243B34] text-white"
                          : "bg-[#F3F5F4] border-[#D1DBD6]"
                      }`}
                    />
                    <input
                      value={exp.company}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          experience: prev.experience.map((x) =>
                            x.id === exp.id
                              ? { ...x, company: e.target.value }
                              : x,
                          ),
                        }))
                      }
                      className={`px-3 py-2 rounded-lg border text-sm ${
                        dark
                          ? "bg-[#0F1715] border-[#243B34] text-white"
                          : "bg-[#F3F5F4] border-[#D1DBD6]"
                      }`}
                    />
                    <div className="flex gap-2">
                      <input
                        value={exp.duration}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            experience: prev.experience.map((x) =>
                              x.id === exp.id
                                ? { ...x, duration: e.target.value }
                                : x,
                            ),
                          }))
                        }
                        className={`flex-1 px-3 py-2 rounded-lg border text-sm ${
                          dark
                            ? "bg-[#0F1715] border-[#243B34] text-white"
                            : "bg-[#F3F5F4] border-[#D1DBD6]"
                        }`}
                      />
                      <button
                        onClick={() =>
                          setData((prev) => ({
                            ...prev,
                            experience: prev.experience.filter(
                              (x) => x.id !== exp.id,
                            ),
                          }))
                        }
                        className="p-2 rounded-lg border border-emerald-900/15"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <label className="block text-xs font-semibold">
                    Responsibilities (one per line)
                  </label>
                  <textarea
                    rows={5}
                    value={exp.responsibilities.join("\n")}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        experience: prev.experience.map((x) =>
                          x.id === exp.id
                            ? {
                                ...x,
                                responsibilities: e.target.value.split("\n"),
                              }
                            : x,
                        ),
                      }))
                    }
                    className={`w-full px-3 py-2 rounded-lg border text-xs ${
                      dark
                        ? "bg-[#0F1715] border-[#243B34] text-white"
                        : "bg-[#F3F5F4] border-[#D1DBD6]"
                    }`}
                  />
                </div>
              ))}
            </div>
          )}

          {/* EDUCATION MANAGER */}
          {adminTab === "education" && (
            <div className="space-y-4">
              <button
                onClick={addEducation}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center gap-2"
                style={{ backgroundColor: accent }}
              >
                <Plus className="w-4 h-4" /> Add Education / Training
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.education.map((edu) => (
                  <div
                    key={edu.id}
                    className={`p-4 rounded-2xl shadow-sm space-y-2.5 ${cardBg}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        value={edu.qualification}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            education: prev.education.map((ed) =>
                              ed.id === edu.id
                                ? { ...ed, qualification: e.target.value }
                                : ed,
                            ),
                          }))
                        }
                        className={`flex-1 px-3 py-1.5 rounded-lg border text-sm font-semibold ${
                          dark
                            ? "bg-[#0F1715] border-[#243B34] text-white"
                            : "bg-[#F3F5F4] border-[#D1DBD6]"
                        }`}
                      />
                      <button
                        onClick={() =>
                          setData((prev) => ({
                            ...prev,
                            education: prev.education.filter(
                              (ed) => ed.id !== edu.id,
                            ),
                          }))
                        }
                        className="p-1.5 rounded-lg border border-emerald-900/15"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <input
                      value={edu.institution}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          education: prev.education.map((ed) =>
                            ed.id === edu.id
                              ? { ...ed, institution: e.target.value }
                              : ed,
                          ),
                        }))
                      }
                      className={`w-full px-3 py-1.5 rounded-lg border text-xs ${
                        dark
                          ? "bg-[#0F1715] border-[#243B34] text-white"
                          : "bg-[#F3F5F4] border-[#D1DBD6]"
                      }`}
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        value={edu.year}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            education: prev.education.map((ed) =>
                              ed.id === edu.id
                                ? { ...ed, year: e.target.value }
                                : ed,
                            ),
                          }))
                        }
                        className={`px-3 py-1.5 rounded-lg border text-xs ${
                          dark
                            ? "bg-[#0F1715] border-[#243B34] text-white"
                            : "bg-[#F3F5F4] border-[#D1DBD6]"
                        }`}
                      />
                      <input
                        value={edu.score}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            education: prev.education.map((ed) =>
                              ed.id === edu.id
                                ? { ...ed, score: e.target.value }
                                : ed,
                            ),
                          }))
                        }
                        className={`px-3 py-1.5 rounded-lg border text-xs ${
                          dark
                            ? "bg-[#0F1715] border-[#243B34] text-white"
                            : "bg-[#F3F5F4] border-[#D1DBD6]"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CERTS & RESUME */}
          {adminTab === "certs" && (
            <div className="space-y-6">
              <div className={`p-6 rounded-2xl shadow-sm space-y-4 ${cardBg}`}>
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <FileText className="w-5 h-5" style={{ color: accent }} />{" "}
                  Resume PDF Manager
                </h2>
                <p className={`text-sm ${textMuted}`}>
                  Current Resume:{" "}
                  <span className="font-semibold">
                    {data.resumeFile.fileName}
                  </span>{" "}
                  ({data.resumeFile.updatedAt})
                </p>
                <div className="flex flex-wrap gap-3">
                  <label
                    className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer flex items-center gap-2"
                    style={{ backgroundColor: accent }}
                  >
                    <Upload className="w-4 h-4" /> Upload / Replace Resume PDF
                    <input
                      type="file"
                      accept="application/pdf"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e.target.files[0], (url, name) => {
                          setData((prev) => ({
                            ...prev,
                            resumeFile: {
                              fileName: name,
                              fileData: url,
                              updatedAt: new Date().toLocaleDateString(),
                            },
                          }));
                          showToast(`Resume replaced with ${name}!`);
                        })
                      }
                    />
                  </label>
                  <button
                    onClick={handleDownloadResume}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium border border-[#008C65]/40 flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" /> Test Download
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  onClick={addCertification}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center gap-2"
                  style={{ backgroundColor: accent }}
                >
                  <Plus className="w-4 h-4" /> Add Certification
                </button>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {data.certifications.map((cert) => (
                    <div
                      key={cert.id}
                      className={`p-4 rounded-2xl shadow-sm space-y-2.5 ${cardBg}`}
                    >
                      <div className="flex gap-2">
                        <input
                          value={cert.name}
                          onChange={(e) =>
                            setData((prev) => ({
                              ...prev,
                              certifications: prev.certifications.map((c) =>
                                c.id === cert.id
                                  ? { ...c, name: e.target.value }
                                  : c,
                              ),
                            }))
                          }
                          className={`flex-1 px-3 py-1.5 rounded-lg border text-sm font-medium ${
                            dark
                              ? "bg-[#0F1715] border-[#243B34] text-white"
                              : "bg-[#F3F5F4] border-[#D1DBD6]"
                          }`}
                        />
                        <button
                          onClick={() =>
                            setData((prev) => ({
                              ...prev,
                              certifications: prev.certifications.filter(
                                (c) => c.id !== cert.id,
                              ),
                            }))
                          }
                          className="p-2 rounded-lg border border-emerald-900/15"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <input
                        value={cert.issuer}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            certifications: prev.certifications.map((c) =>
                              c.id === cert.id
                                ? { ...c, issuer: e.target.value }
                                : c,
                            ),
                          }))
                        }
                        className={`w-full px-3 py-1.5 rounded-lg border text-xs ${
                          dark
                            ? "bg-[#0F1715] border-[#243B34] text-white"
                            : "bg-[#F3F5F4] border-[#D1DBD6]"
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECTION VISIBILITY */}
          {adminTab === "sections" && (
            <div
              className={`p-6 rounded-2xl shadow-sm grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 ${cardBg}`}
            >
              {Object.keys(data.sectionsVisible).map((key) => {
                const enabled = data.sectionsVisible[key];
                return (
                  <button
                    key={key}
                    onClick={() =>
                      setData((prev) => ({
                        ...prev,
                        sectionsVisible: {
                          ...prev.sectionsVisible,
                          [key]: !enabled,
                        },
                      }))
                    }
                    className={`p-4 rounded-xl border flex items-center justify-between transition ${
                      enabled
                        ? "border-[#008C65] bg-[#008C65]/10"
                        : "border-emerald-900/15 opacity-60"
                    }`}
                  >
                    <span className="capitalize font-semibold text-sm">
                      {key}
                    </span>
                    {enabled ? (
                      <Eye className="w-4 h-4 text-[#008C65] dark:text-[#A7F3D0]" />
                    ) : (
                      <EyeOff className="w-4 h-4" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </main>
      </div>
    );
  }

  // ==========================
  // PUBLIC PORTFOLIO VIEW
  // ==========================
  if (!loaded && !loadError) {
    const welcome = initialWelcomeMessage || data.welcomeMessageSettings;
    return (
      <WelcomeMessage
        photo={welcome.photo || undefined}
        heading={welcome.heading}
        subtitle={welcome.subtitle}
      />
    );
  }

  if (!loaded) {
    return (
      <main
        className={`min-h-screen flex items-center justify-center p-6 transition-colors ${bgMain}`}
      >
        <div className="w-full max-w-sm text-center">
          <div role="alert">
            <p className={`mb-5 ${textMuted}`}>
              We couldn’t load the latest portfolio. Please check your connection and try again.
            </p>
            <button
              type="button"
              onClick={loadPortfolio}
              className="rounded-xl px-5 py-3 font-semibold text-white shadow-md transition hover:opacity-90"
              style={{ backgroundColor: accent }}
            >
              Try again
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className={`pf min-h-screen transition-colors duration-300 ${bgMain}`}>
      <style>{CSS}</style>
      <div className="bg" aria-hidden="true">
        <b />
        <b />
        {Array.from({ length: 14 }, (_, i) => (
          <i
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              animationDelay: `-${i * 1.7}s`,
            }}
          />
        ))}
      </div>
      <ToastBanner />

      {/* STICKY NAVBAR */}
      <header className={`sticky top-0 z-40 backdrop-blur-md ${navBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-2.5 font-bold text-lg tracking-tight"
          >
            <span
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm shadow-sm"
              style={{ backgroundColor: accent }}
            >
              {initials}
            </span>
            <span className="hidden sm:inline">{data.personal.name}</span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                data-nav={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition hover:bg-emerald-500/10 ${
                  dark ? "text-[#E2F1EC]" : "text-[#252B2A]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl border border-emerald-900/15 hover:bg-emerald-500/10 transition"
              aria-label="Toggle light/dark mode"
            >
              {dark ? (
                <Sun className="w-4 h-4 text-[#A7F3D0]" />
              ) : (
                <Moon className="w-4 h-4 text-[#064E3B]" />
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl border border-emerald-900/15"
              aria-label="Open menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div className={`drawer lg:hidden ${mobileMenuOpen ? "open" : ""}`}>
          <div>
            <div
              className={`border-t border-emerald-900/10 px-4 py-3 space-y-1 ${bgMain}`}
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-emerald-500/10"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* 1. HOME / HERO */}
      {data.sectionsVisible.home && (
        <section id="home" className="relative overflow-hidden py-16">
          <div className="blob -top-20 -left-20" />
          <div className="blob bottom-0 right-0" />
          <button
            onClick={() => scrollToSection("about")}
            className="cue"
            aria-label="Scroll to About"
          >
            <ChevronRight className="w-6 h-6 rotate-90" />
          </button>
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              background: dark
                ? "radial-gradient(circle at 80% 20%, #008C65 0%, transparent 55%)"
                : "radial-gradient(circle at 80% 20%, #A7F3D0 0%, transparent 55%)",
            }}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border"
                style={{
                  backgroundColor: dark ? "rgba(167,243,208,0.1)" : "#F3F5F4",
                  borderColor: dark ? "rgba(167,243,208,0.3)" : "#A7F3D0",
                  color: dark ? "#A7F3D0" : "#064E3B",
                }}
              >
                <Sparkles className="w-3.5 h-3.5" /> Open to Frontend & Full
                Stack Roles
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                Hi, I'm <span className="name">{data.personal.name}</span>
              </h1>

              <p
                className="text-lg sm:text-xl font-semibold"
                style={{ color: dark ? "#D1FAE5" : "#064E3B" }}
              >
                <RoleTicker
                  roles={data.personal.title.split("|").map((t) => t.trim())}
                />
              </p>

              <p className={`text-base leading-relaxed max-w-2xl ${textMuted}`}>
                {data.personal.summary}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={handleDownloadResume}
                  className="px-6 py-3 rounded-xl font-semibold text-white shadow-lg hover:opacity-95 transition flex items-center gap-2"
                  style={{ backgroundColor: accent }}
                >
                  <Download className="w-4 h-4" /> Download Resume
                </button>
                <button
                  onClick={() => scrollToSection("projects")}
                  className={`px-6 py-3 rounded-xl font-semibold border transition flex items-center gap-2 ${
                    dark
                      ? "border-[#A7F3D0]/40 text-[#A7F3D0] hover:bg-[#A7F3D0]/10"
                      : "border-[#008C65] text-[#064E3B] hover:bg-[#008C65]/10"
                  }`}
                >
                  View Projects <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="px-6 py-3 rounded-xl font-semibold border border-teal-600 flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" /> Contact Me
                </button>
              </div>

              <div className="flex items-center gap-3 pt-3">
                <a
                  href={data.personal.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`p-2.5 rounded-xl border transition hover:scale-105 ${cardBg}`}
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={data.personal.linkedinUrl || "#"}
                  onClick={(e) => {
                    if (
                      !data.personal.linkedinUrl ||
                      data.personal.linkedinUrl === "#"
                    ) {
                      e.preventDefault();
                      showToast(`LinkedIn: ${data.personal.linkedinHandle}`);
                    }
                  }}
                  className={`p-2.5 rounded-xl border transition hover:scale-105 ${cardBg}`}
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${data.personal.email}`}
                  className={`p-2.5 rounded-xl border transition hover:scale-105 ${cardBg}`}
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Profile Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div
                className={`relative w-72 sm:w-80 rounded-3xl p-6 shadow-2xl ${cardBg}`}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  {data.personal.profilePhoto ? (
                    <img
                      src={data.personal.profilePhoto}
                      alt={data.personal.name}
                      className="w-40 h-40 rounded-full object-cover border-4 shadow-md"
                      style={{ borderColor: accent }}
                    />
                  ) : (
                    <div
                      className="w-40 h-40 rounded-full flex items-center justify-center text-white text-5xl font-extrabold shadow-lg border-4 border-[#A7F3D0]"
                      style={{
                        background: `linear-gradient(135deg, #064E3B 0%, ${accent} 100%)`,
                      }}
                    >
                      {initials}
                    </div>
                  )}
                  <div>
                    <h2 className="text-xl font-bold">{data.personal.name}</h2>
                    <p className={`text-xs font-medium mt-1 ${textMuted}`}>
                      {data.personal.title}
                    </p>
                  </div>
                  <div className="w-full pt-3 border-t border-emerald-900/10 grid grid-cols-2 gap-3 text-center">
                    <div className={`p-2.5 rounded-xl ${bgAlt}`}>
                      <div
                        className="text-lg font-bold"
                        style={{ color: dark ? "#A7F3D0" : accent }}
                      >
                        {data.projects.length}
                      </div>
                      <div className={`text-[11px] ${textMuted}`}>Projects</div>
                    </div>
                    <div className={`p-2.5 rounded-xl ${bgAlt}`}>
                      <div
                        className="text-lg font-bold"
                        style={{ color: dark ? "#A7F3D0" : accent }}
                      >
                        {data.skills.length}
                      </div>
                      <div className={`text-[11px] ${textMuted}`}>
                        Tech Skills
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. ABOUT ME */}
      {data.sectionsVisible.about && (
        <section id="about" className={`py-20 ${bgAlt}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mt-2">About Me</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className={`p-7 rounded-2xl shadow-sm space-y-4 ${cardBg}`}>
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Terminal
                    className="w-5 h-5"
                    style={{ color: dark ? "#A7F3D0" : accent }}
                  />
                  Career Objective
                </h3>
                <p
                  className={`leading-relaxed text-sm sm:text-base ${textMuted}`}
                >
                  {data.personal.careerObjective}
                </p>
              </div>
              <div className={`p-7 rounded-2xl shadow-sm space-y-4 ${cardBg}`}>
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Sparkles
                    className="w-5 h-5"
                    style={{ color: dark ? "#A7F3D0" : accent }}
                  />
                  Professional Interests
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {data.personal.interests.map((interest, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border"
                      style={{
                        backgroundColor: dark
                          ? "rgba(167,243,208,0.1)"
                          : "#F3F5F4",
                        borderColor: dark
                          ? "rgba(167,243,208,0.25)"
                          : "#A7F3D0",
                        color: dark ? "#A7F3D0" : "#064E3B",
                      }}
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. TECHNICAL SKILLS */}
      {data.sectionsVisible.skills && (
        <section id="skills" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mt-2">
                Technical Skills
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillCategories.map((cat) => {
                const list = data.skills.filter((s) => s.category === cat);
                if (!list.length) return null;
                return (
                  <div
                    key={cat}
                    className={`p-6 rounded-2xl shadow-sm hover:shadow-md transition ${cardBg}`}
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <div
                        className="p-2.5 rounded-xl text-white"
                        style={{ backgroundColor: accent }}
                      >
                        {getCategoryIcon(cat)}
                      </div>
                      <h3 className="text-lg font-bold">{cat}</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {list.map((skill) => (
                        <div
                          key={skill.id}
                          className="flex items-center gap-2 p-2 rounded-xl border border-teal-600/20 text-sm font-medium transition hover:-translate-y-1 hover:border-teal-500"
                        >
                          <TechIcon name={skill.name} />
                          <span>{skill.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 4. EXPERIENCE */}
      {data.sectionsVisible.experience && (
        <section id="experience" className={`py-20 ${bgAlt}`}>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mt-2">
                Professional Experience
              </h2>
            </div>

            <div className="tl space-y-6">
              {data.experience.map((exp) => (
                <div
                  key={exp.id}
                  className={`p-7 rounded-2xl shadow-sm border-l-4 ${cardBg}`}
                  style={{ borderLeftColor: accent }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{exp.role}</h3>
                      <p
                        className="font-semibold text-sm mt-0.5"
                        style={{ color: dark ? "#A7F3D0" : accent }}
                      >
                        {exp.company}
                      </p>
                    </div>
                    <span
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${bgAlt}`}
                    >
                      {exp.duration}
                    </span>
                  </div>
                  <ul
                    className={`space-y-2.5 text-sm leading-relaxed list-disc pl-5 ${textMuted}`}
                  >
                    {exp.responsibilities.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                  {exp.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-emerald-900/10">
                      {exp.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg text-xs font-medium"
                          style={{
                            backgroundColor: dark
                              ? "rgba(167,243,208,0.12)"
                              : "#F3F5F4",
                            color: dark ? "#A7F3D0" : "#064E3B",
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. PROJECTS */}
      {data.sectionsVisible.projects && (
        <section id="projects" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl sm:text-4xl font-bold mt-2">Projects</h2>
            </div>

            <div className="flex justify-center gap-2 mb-10">
              {["All", "Full Stack", "Frontend"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setProjectFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                    projectFilter === cat ? "text-white shadow-sm" : cardBg
                  }`}
                  style={
                    projectFilter === cat
                      ? { backgroundColor: accent }
                      : undefined
                  }
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className={`project rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col ${cardBg}`}
                >
                  <ProjectMockup project={project} accent={accent} />
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="text-lg font-bold">{project.title}</h3>
                      <span
                        className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full"
                        style={{
                          backgroundColor: dark
                            ? "rgba(167,243,208,0.12)"
                            : "#F3F5F4",
                          color: dark ? "#A7F3D0" : "#064E3B",
                        }}
                      >
                        {project.category}
                      </span>
                    </div>
                    <p
                      className={`text-sm leading-relaxed mb-4 flex-1 ${textMuted}`}
                    >
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technologies
                        .map((t) => t.trim())
                        .filter(Boolean)
                        .map((tech, idx) => (
                          <span
                            key={idx}
                            className={`text-[11px] font-medium px-2.5 py-1 rounded-md ${bgAlt}`}
                          >
                            {tech}
                          </span>
                        ))}
                    </div>
                    <div className="flex items-center gap-2 pt-3 border-t border-emerald-900/10">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 py-2 px-3 rounded-xl text-xs font-semibold text-white flex items-center justify-center gap-1.5 hover:opacity-95"
                        style={{ backgroundColor: "#064E3B" }}
                      >
                        <Github className="w-3.5 h-3.5" /> GitHub
                      </a>
                      {!blank(project.liveUrl) && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 py-2 px-3 rounded-xl text-xs font-semibold border border-[#008C65]/40 flex items-center justify-center gap-1.5 hover:bg-emerald-500/10"
                        >
                          <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. EDUCATION & TRAINING */}
      {data.sectionsVisible.education && (
        <section id="education" className={`py-20 ${bgAlt}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mt-2">
                Education & Training
              </h2>
            </div>

            <div className="tl space-y-6 max-w-3xl mx-auto">
              {data.education.map((edu) => (
                <div
                  key={edu.id}
                  className={`p-6 rounded-2xl shadow-sm flex gap-4 ${cardBg}`}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: accent }}
                  >
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-bold">{edu.qualification}</h3>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#A7F3D0]/30 text-[#064E3B] dark:text-[#A7F3D0]">
                        {edu.year}
                      </span>
                    </div>
                    <p className={`text-sm font-medium ${textMuted}`}>
                      {edu.institution}
                    </p>
                    <p
                      className="text-sm font-bold pt-1"
                      style={{ color: dark ? "#A7F3D0" : accent }}
                    >
                      {edu.score}
                    </p>
                    {edu.notes && (
                      <p className={`text-xs pt-1 ${textMuted}`}>{edu.notes}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. CERTIFICATIONS */}
      {data.sectionsVisible.certifications && (
        <section id="certifications" className="py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mt-2">
                Certifications
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className={`p-6 rounded-2xl shadow-sm flex items-center gap-4 ${cardBg}`}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: "#064E3B" }}
                  >
                    <Award className="w-6 h-6 text-[#A7F3D0]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base">{cert.name}</h3>
                    <p className={`text-sm ${textMuted}`}>{cert.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. RESUME */}
      {data.sectionsVisible.resume && (
        <section id="resume" className={`py-20 ${bgAlt}`}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className={`p-8 sm:p-10 rounded-3xl shadow-md text-center space-y-5 ${cardBg}`}
            >
              <div
                className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center text-white"
                style={{ backgroundColor: accent }}
              >
                <FileText className="w-7 h-7" />
              </div>
              <h2 className="text-3xl font-bold">Resume</h2>
              <p
                className={`text-sm sm:text-base max-w-xl mx-auto ${textMuted}`}
              >
                Download {data.personal.name}'s latest resume (
                {data.resumeFile.fileName}) featuring full experience, project
                highlights, skills, education, and certifications.
              </p>
              <button
                onClick={handleDownloadResume}
                className="px-7 py-3.5 rounded-xl font-semibold text-white shadow-lg hover:opacity-95 transition inline-flex items-center gap-2"
                style={{ backgroundColor: accent }}
              >
                <Download className="w-5 h-5" /> Download Resume PDF
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 9. CONTACT */}
      {data.sectionsVisible.contact && (
        <section id="contact" className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mt-2">
                Contact Me
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              <div
                className={`lg:col-span-2 p-7 rounded-2xl shadow-sm space-y-5 ${cardBg}`}
              >
                <h3 className="text-xl font-bold">Direct Details</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#008C65]/15 text-[#008C65] dark:text-[#A7F3D0]">
                      <Mail className="w-4 h-4" />
                    </div>
                    <a
                      href={`mailto:${data.personal.email}`}
                      className="hover:underline break-all"
                    >
                      {data.personal.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#008C65]/15 text-[#008C65] dark:text-[#A7F3D0]">
                      <Phone className="w-4 h-4" />
                    </div>
                    <span>{data.personal.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#008C65]/15 text-[#008C65] dark:text-[#A7F3D0]">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <span className="break-all">
                      {data.personal.linkedinHandle}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#008C65]/15 text-[#008C65] dark:text-[#A7F3D0]">
                      <Github className="w-4 h-4" />
                    </div>
                    <a
                      href={data.personal.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline"
                    >
                      github.com/{data.personal.githubHandle}
                    </a>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleContactSubmit}
                className={`lg:col-span-3 p-7 rounded-2xl shadow-sm space-y-4 ${cardBg}`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, name: e.target.value })
                      }
                      placeholder="Recruiter / Hiring Manager"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
                        dark
                          ? "bg-[#0F1715] border-[#243B34] text-white focus:ring-[#A7F3D0]"
                          : "bg-[#F3F5F4] border-[#D1DBD6] focus:ring-[#008C65]"
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          email: e.target.value,
                        })
                      }
                      placeholder="you@company.com"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
                        dark
                          ? "bg-[#0F1715] border-[#243B34] text-white focus:ring-[#A7F3D0]"
                          : "bg-[#F3F5F4] border-[#D1DBD6] focus:ring-[#008C65]"
                      }`}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        message: e.target.value,
                      })
                    }
                    placeholder="Hello Mounika, I'd love to discuss a developer opportunity..."
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
                      dark
                        ? "bg-[#0F1715] border-[#243B34] text-white focus:ring-[#A7F3D0]"
                        : "bg-[#F3F5F4] border-[#D1DBD6] focus:ring-[#008C65]"
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl font-semibold text-white shadow-md hover:opacity-95 transition flex items-center gap-2"
                  style={{ backgroundColor: accent }}
                >
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      )}

      {/* 10. FOOTER */}
      <footer className="py-10 border-t border-emerald-900/15 bg-[#064E3B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <div className="font-bold text-base">{data.personal.name}</div>
            <p className="text-xs text-[#A7F3D0]">
              Built with passion for clean UI, scalable full-stack code, and
              great user experiences.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={data.personal.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${data.personal.email}`}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
          <div className="text-xs text-[#A7F3D0]">
            © 2026 {data.personal.name}. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
