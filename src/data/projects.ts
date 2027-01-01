export type Project = {
  id: string; slug: string; title: string; category: string; description: string;
  technologies: string[]; cover: string; screenshots: string[]; github: string; demo: string;
  status: string; featured: boolean; problem: string; solution: string;
  contribution: string; features: string[]; challenges: string;
};
// Empty strings are hidden on the site. Image paths start with /images/projects/...
const blank = { cover: "", screenshots: [] as string[], github: "", demo: "", challenges: "", featured: true };
export const projects: Project[] = [
  { ...blank, id: "1", slug: "parse", title: "PARSE", category: "AI Risk Analysis", status: "Status to be added",
    description: "Pakistan Automated Risk and Security Engine: an AI-powered incident intelligence platform that analyzes historical incidents, finds similarities, examines impacts and generates localized risk scenarios.",
    technologies: ["Python","FastAPI","Next.js","TypeScript","SQLite","Gemini API","Groq API"],
    problem: "Lessons from past incidents are hard to compare and apply to a specific location.",
    solution: "A platform for similarity, impact and cross-domain analysis with geographic filtering and AI-generated reports.",
    contribution: "Add your specific contribution here.",
    features: ["Historical incident similarity analysis","Incident-to-impact analysis","Cross-domain incident analysis","Geographic filtering","Explainable risk classification","AI-generated analysis reports"] },
  { ...blank, id: "2", slug: "farm-management", title: "Integrated Farm Management System", category: "Business Software", status: "Feature scope; completion to be confirmed",
    description: "A farm management application for cattle and goat farming, with separate operational workflows.",
    technologies: ["React","TypeScript","Database"],
    problem: "Cattle and goat operations need different records and routines.",
    solution: "Separate workflows for each operation within one application.",
    contribution: "Add your specific contribution here.",
    features: ["Animal records","Breeding management","Animal health records","Milk production and sales","Goat management","Inventory and finances","Reports and analytics"] },
  { ...blank, id: "3", slug: "electrical-shop-erp", title: "Electrical Shop Management System", category: "ERP / Retail", status: "Internship client project",
    description: "A real-world shop management application supporting billing, sales, inventory and financial records, built during my internship at Incology Systems.",
    technologies: ["React","Next.js","TypeScript","JavaScript","PHP","SQLite"],
    problem: "A shop needs billing, stock and ledger records to work together.",
    solution: "One management application covering sales, inventory and financial records.",
    contribution: "I contributed to frontend and backend tasks as an intern at Incology Systems.",
    features: ["Billing and invoices","Sales tracking","Inventory management","Stock management","Ledger management","Financial transaction records"] },
  { ...blank, id: "4", slug: "boxxed", title: "Boxxed Restaurant Dashboard", category: "Restaurant Dashboard", status: "Internship client project",
    description: "A restaurant management dashboard whose frontend I contributed to during my internship at Incology Systems.",
    technologies: ["React","TypeScript","HTML","CSS","JavaScript"],
    problem: "Restaurant teams need a clear web interface for management tasks.",
    solution: "A web dashboard built from frontend components.",
    contribution: "I developed frontend components.",
    features: ["Dashboard interface components"] },
];
