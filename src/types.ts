export type UserRole = 'student' | 'professor' | 'researcher';
export type TopicLevel = 'bachelor' | 'master' | 'phd';
export type ApplicationStatus = 'pending' | 'approved' | 'rejected';
export type ProjectStatus = 'active' | 'completed';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  bio?: string;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  objectives?: string;
  requiredResources?: string;
  requiredSkills?: string[];
  supervisorId: string;
  maxStudents: number;
  level: TopicLevel;
  tags: string[];
  deadline?: string;
  createdAt: string;
}

export interface Application {
  id: string;
  topicId: string;
  studentId: string;
  motivation: string;
  cvUrl?: string;
  portfolioUrl?: string;
  status: ApplicationStatus;
  appliedAt: string;
  reviewedAt?: string;
}

export interface Project {
  id: string;
  topicId: string;
  studentId: string;
  supervisorId: string;
  title: string;
  description?: string;
  status: ProjectStatus;
  milestones: Milestone[];
  files: ProjectFile[];
  messages: Message[];
  meetings: Meeting[];
  startedAt: string;
}

export interface Milestone {
  id: string;
  title: string;
  description?: string;
  dueDate: string;
  completed: boolean;
  completedAt?: string;
}

export interface ProjectFile {
  id: string;
  name: string;
  size: string;
  type: string;
  uploadedAt: string;
  uploadedBy: string;
  version: number;
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  sentAt: string;
  read: boolean;
}

export interface Meeting {
  id: string;
  title: string;
  description?: string;
  scheduledAt: string;
  duration: number;
  location?: string;
  scheduledBy: string;
}
