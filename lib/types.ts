export interface User {
  _id?: string;
  email: string;
  password?: string;
  name?: string;
  subscription?: {
    isActive: boolean;
    plan: "monthly" | "yearly" | null;
    expiresAt: Date | null;
    stripeCustomerId?: string;
  };
  resumes?: Resume[];
  createdAt?: Date;
}

export interface Resume {
  _id?: string;
  userId: string;
  name: string;
  email: string;
  phone?: string;
  title?: string;
  summary?: string;
  skills: string[];
  education: Education[];
  experience: Experience[];
  projects: Project[];
  certifications?: Certification[];
  template?: "classic" | "modern" | "premium";
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Certification {
  name: string;
  issuer: string;
  date?: string;
  _id?: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  _id?: string;
}

export interface Experience {
  title: string;
  company: string;
  duration: string;
  description: string;
  _id?: string;
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  _id?: string;
}

export interface InterviewQuestion {
  _id?: string;
  role: "frontend" | "backend" | "fullstack";
  question: string;
  answer: string;
  difficulty: "easy" | "medium" | "hard";
  createdAt?: Date;
}

export interface PaymentLog {
  _id?: string;
  userId: string;
  amount: number;
  plan: "monthly" | "yearly";
  stripePaymentId: string;
  status: "success" | "failed";
  createdAt?: Date;
}

