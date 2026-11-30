export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  level: string;
  salaryMin: number;
  salaryMax: number;
  tags: string[];
  description: string;
  requirements: string[];
}
