export interface User {
  id: string; // GitHub numeric ID as a string
  login: string;
  name: string;
  avatar: string;
}

export interface Team {
  id: string;
  name:string;
  ownerId: string;
  members: string[]; // Array of user IDs
  createdAt: Date;
}

export interface Repository {
  id: string; // GitHub repo ID as a string
  name: string;
  fullName: string;
  ownerLogin: string;
  ownerId: string;
  htmlUrl: string;
  private: boolean;
  lastScan: Date | null;
  connectedAt: Date;
}

export interface GhRepo {
  id: number;
  name: string;
  full_name: string;
  private: boolean;
  html_url: string;
  owner: {
    login: string;
    id: number;
  };
  // other fields from github api
  [key: string]: any;
}

export interface RepoAnalysis {
  id: string;
  repoId: string;
  healthScore: number;
  insights: string;
  analyzedAt: Date;
}
