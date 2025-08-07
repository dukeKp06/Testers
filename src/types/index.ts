export interface User {
  id: string;
  fullName: string;
  email: string;
  isLoggedIn: boolean;
  role: 'tester' | 'company';
}

export interface Tester {
  id: string;
  fullName: string;
  email: string;
  skills: string[];
  experience: string;
  joinedDate: string;
}

export interface Startup {
  id: string;
  name: string;
  website: string;
  description: string;
  contact: string;
  submittedDate: string;
  category: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (fullName: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}
