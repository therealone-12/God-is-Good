
export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  country: string;
  salary: string;
  description: string;
  visaSponsored: boolean;
  postedAt: string;
  tags: string[];
}

export interface VisaStatus {
  country: string;
  type: string;
  eligibility: 'High' | 'Medium' | 'Low';
  requirements: string[];
  link: string;
}

export interface UserProfile {
  name: string;
  experience: string;
  education: string;
  preferredCountries: string[];
  skills: string[];
}

export enum CountryCode {
  PT = 'Portugal',
  BR = 'Brasil',
  CA = 'Canadá',
  US = 'EUA',
  DE = 'Alemanha',
  FR = 'França'
}
