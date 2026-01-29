import {
  Award,
  BarChart3,
  Briefcase,
  Building2,
  Clock,
  FileText,
  LayoutDashboard,
  MessageSquare,
  Plus,
  Search,
  Shield,
  Users,
} from "lucide-react";

export const jobSeekerFeatures = [
  {
    icon: Search,
    title: "Smart Job Matching",
    description:
      "AI-powered job recommendations tailored to your skills, experience, and career preferences.",
  },
  {
    icon: FileText,
    title: "Resume Builder",
    description:
      "Create professional, recruiter-friendly resumes with easy templates and guidance.",
  },
  {
    icon: MessageSquare,
    title: "Direct Messaging",
    description:
      "Communicate directly with recruiters and employers for faster hiring decisions.",
  },
  {
    icon: Award,
    title: "Skill Recognition",
    description:
      "Highlight verified skills, certifications, and achievements to stand out to employers.",
  },
];

export const employerFeatures = [
  {
    icon: Users,
    title: "Talent Pool Access",
    description:
      "Explore a large pool of qualified candidates filtered by skills, role, and experience.",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description:
      "Monitor job performance, applicant trends, and hiring metrics in real time.",
  },
  {
    icon: Shield,
    title: "Verified Candidates",
    description:
      "Hire with confidence using profiles verified for skills, experience, and authenticity.",
  },
  {
    icon: Clock,
    title: "Quick Hiring",
    description:
      "Speed up recruitment with automated shortlisting and streamlined hiring workflows.",
  },
];

export const NAVIGATION_MENU = [
  { id: "employer-dashboard", name: "Dashboard", icon: LayoutDashboard },
  { id: "post-job", name: "Post Job", icon: Plus },
  { id: "manage-jobs", name: "Manage Jobs", icon: Briefcase },
  { id: "company-profile", name: "Company Profile", icon: Building2 },
];

export const CATEGORIES = [
  { value: "Engineering", label: "Engineering" },
  { value: "Design", label: "Design" },
  { value: "Marketing", label: "Marketing" },
  { value: "Sales", label: "Sales" },
  { value: "IT & Software", label: "IT & Software" },
  { value: "Customer Service", label: "Customer Service" },
  { value: "Product", label: "Product" },
  { value: "Operations", label: "Operations" },
  { value: "Finance", label: "Finance" },
  { value: "HR", label: "HR" },
  { value: "Other", label: "Other" },
];

export const JOB_TYPES = [
  { value: "Remote", label: "Remote" },
  { value: "Full-Time", label: "Full-Time" },
  { value: "Part-Time", label: "Part-Time" },
  { value: "Contract", label: "Contract" },
  { value: "Internship", label: "Internship" },
];

export const SALARY_RANGES = [
  "Less than $1000",
  "$1000 - $15000",
  "More than $15000",
];
