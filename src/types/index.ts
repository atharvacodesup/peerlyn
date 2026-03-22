export interface UserProfile {
  id: string;
  studentId?: string;
  name: string;
  email?: string;
  phone?: string;
  avatarUrl?: string;
  village: string;
  district: string;
  college: string;
  branch: string;
  year: string;
  course: string;
  skills: string[];
  interests: string[];
  bio: string;
  connections?: string[];
  savedProfiles?: string[];
}

export interface MatchScore {
  score: number;
  reasons: string[];
}
