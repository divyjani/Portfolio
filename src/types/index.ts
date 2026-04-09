export interface Experience {
  company: string;
  role: string;
  duration: string;
  description: string;
}

export interface Project {
  name: string;
  description: string;
}

export interface ProfileData {
  experience: Experience[];
  skills: string[];
  projects: Project[];
  certifications: any[];
}
