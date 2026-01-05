export type UserRole = 'student' | 'professor' | 'researcher';
export type TopicLevel = 'bachelor' | 'master' | 'phd';
export type ApplicationStatus = 'pending' | 'approved' | 'rejected';
export type ProjectStatus = 'active' | 'completed';
export type TopicType = 'thesis' | 'project'| 'research';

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
  objectives?: string;      // Scenariu Profesor: Obiective
  requiredResources?: string; // Scenariu Profesor: Resurse
  requiredSkills?: string[];  // Scenariu Profesor: Competente
  supervisorId: string;
  maxStudents: number;
  availableSlots?: number;  // Scenariu Profesor: Locuri disponibile (optional)
  level: TopicLevel;        // Scenariu Profesor: Nivel (Licenta/Master/Doctorat)
  tags: string[];
  deadline?: string;        // Scenariu Profesor: Termen limita
  visibility: 'public' | 'private'; // Scenariu Profesor: Vizibilitate
  type: 'thesis' | 'project'| 'research'; // Mentinem pentru compatibilitate
  createdAt: string;
}

export interface Application {
  id: string;
  topicId: string;
  studentId: string;
  motivation: string;
  cvUrl?: string;          // Scenariu Student: CV
  portfolioUrl?: string;   // Scenariu Student: Portofoliu
  status: ApplicationStatus;
  appliedAt: string;
  reviewedAt?: string;
}

export interface Project {
  researcherId?: string;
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
  similarityReport?: string; // NOU
  feedback?: string;         // NOU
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

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  // ... (state-uri existente)

  // MODIFICĂM funcția addFile existentă cu aceasta nouă:
  const addFile = (projectId: string, file: ProjectFile) => {
    // 1. Adăugăm fișierul imediat
    setProjects(prev =>
      prev.map(project =>
        project.id === projectId
          ? { ...project, files: [file, ...project.files] }
          : project
      )
    );

    // 2. Simulăm generarea raportului de similaritate după 2 secunde (doar pentru studenți)
    if (file.uploadedBy.includes('student')) {
      setTimeout(() => {
        const similarityScore = Math.floor(Math.random() * 20); // 0-20% random
        
        setProjects(prev =>
          prev.map(project =>
            project.id === projectId
              ? {
                  ...project,
                  files: project.files.map(f => 
                    f.id === file.id 
                      ? { ...f, similarityReport: `${similarityScore}%`, status: 'reviewed' } // Adăugăm câmpuri noi (vezi types mai jos)
                      : f
                  )
                }
              : project
          )
        );
      }, 2000);
    }
  };