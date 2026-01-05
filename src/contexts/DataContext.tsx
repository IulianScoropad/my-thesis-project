import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Topic, Application, Project, User, Milestone, ProjectFile, Message, Meeting, ApplicationStatus } from '../types';
import { mockTopics as initialTopics, mockApplications as initialApplications, mockProjects as initialProjects, mockUsers } from '../mockData';

interface DataContextType {
  topics: Topic[];
  applications: Application[];
  projects: Project[];
  users: User[];

  addTopic: (topic: Topic) => void;
  updateTopic: (topicId: string, updates: Partial<Topic>) => void;
  deleteTopic: (topicId: string) => void;

  addApplication: (application: Application) => void;
  updateApplicationStatus: (applicationId: string, status: ApplicationStatus) => void;
  getApplicationsByTopic: (topicId: string) => Application[];
  getApplicationsByStudent: (studentId: string) => Application[];

  addProject: (project: Partial<Project>) => void;
  updateProject: (projectId: string, updates: Partial<Project>) => void;
  getProjectsByStudent: (studentId: string) => Project[];
  getProjectsBySupervisor: (supervisorId: string) => Project[];

  toggleMilestone: (projectId: string, milestoneId: string) => void;
  addMilestone: (projectId: string, milestone: Milestone) => void;

  addFile: (projectId: string, file: ProjectFile) => void;
  deleteFile: (projectId: string, fileId: string) => void;

  addMessage: (projectId: string, message: Message) => void;
  markMessageAsRead: (projectId: string, messageId: string) => void;

  addMeeting: (projectId: string, meeting: Meeting) => void;
  updateMeeting: (projectId: string, meetingId: string, updates: Partial<Meeting>) => void;

  getUser: (userId: string) => User | undefined;
  getTopic: (topicId: string) => Topic | undefined;
  getProject: (projectId: string) => Project | undefined;
  getTopicSlotInfo: (topicId: string) => { current: number; max: number; isFull: boolean };
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

interface DataProviderProps {
  children: ReactNode;
}

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  const [topics, setTopics] = useState<Topic[]>(initialTopics);
  const [applications, setApplications] = useState<Application[]>(initialApplications);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const users = mockUsers;

  const addTopic = (topic: Topic) => {
    setTopics(prev => [topic, ...prev]);
  };

  const updateTopic = (topicId: string, updates: Partial<Topic>) => {
    setTopics(prev => prev.map(t => t.id === topicId ? { ...t, ...updates } : t));
  };

  const deleteTopic = (topicId: string) => {
    setTopics(prev => prev.filter(t => t.id !== topicId));
  };

  const addApplication = (application: Application) => {
    setApplications(prev => [...prev, application]);
  };

  const updateApplicationStatus = (applicationId: string, status: ApplicationStatus) => {
    setApplications(prev =>
      prev.map(app =>
        app.id === applicationId
          ? { ...app, status, reviewedAt: status === 'pending' ? undefined : new Date().toISOString() }
          : app
      )
    );

    if (status === 'approved') {
      const application = applications.find(a => a.id === applicationId);
      const topic = topics.find(t => t.id === application?.topicId);
      if (application && topic) {
        const newProject: Project = {
          researcherId: undefined,
          id: `proj-${Date.now()}`,
          topicId: application.topicId,
          studentId: application.studentId,
          supervisorId: topic.supervisorId,
          title: topic.title,
          description: topic.description,
          status: 'active',
          startedAt: new Date().toISOString(),
          milestones: [],
          files: [],
          messages: [],
          meetings: []
        };
        addProject(newProject);
      }
    }
  };

  const getApplicationsByTopic = (topicId: string) => {
    return applications.filter(app => app.topicId === topicId);
  };

  const getApplicationsByStudent = (studentId: string) => {
    return applications.filter(app => app.studentId === studentId);
  };

  const addProject = (project: Partial<Project>) => {
    const fullProject: Project = {
      researcherId: project.researcherId,
      id: project.id ?? `proj-${Date.now()}`,
      topicId: project.topicId ?? '',
      studentId: project.studentId ?? '',
      supervisorId: project.supervisorId ?? '',
      title: project.title ?? 'Untitled Project',
      description: project.description,
      status: (project.status ?? 'active') as Project['status'],
      milestones: project.milestones ?? [],
      files: project.files ?? [],
      messages: project.messages ?? [],
      meetings: project.meetings ?? [],
      startedAt: project.startedAt ?? new Date().toISOString()
    };
    setProjects(prev => [fullProject, ...prev]);
  };

  const updateProject = (projectId: string, updates: Partial<Project>) => {
    setProjects(prev => prev.map(p => p.id === projectId ? { ...p, ...updates } : p));
  };

  const getProjectsByStudent = (studentId: string) => {
    return projects.filter(p => p.studentId === studentId);
  };

  const getProjectsBySupervisor = (supervisorId: string) => {
    return projects.filter(p => p.supervisorId === supervisorId);
  };

  const toggleMilestone = (projectId: string, milestoneId: string) => {
    setProjects(prev =>
      prev.map(project =>
        project.id === projectId
          ? {
              ...project,
              milestones: project.milestones.map(milestone =>
                milestone.id === milestoneId
                  ? {
                      ...milestone,
                      completed: !milestone.completed,
                      completedAt: !milestone.completed ? new Date().toISOString() : undefined
                    }
                  : milestone
              )
            }
          : project
      )
    );
  };

  const addMilestone = (projectId: string, milestone: Milestone) => {
    setProjects(prev =>
      prev.map(project =>
        project.id === projectId
          ? { ...project, milestones: [...project.milestones, milestone] }
          : project
      )
    );
  };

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

  const deleteFile = (projectId: string, fileId: string) => {
    setProjects(prev =>
      prev.map(project =>
        project.id === projectId
          ? { ...project, files: project.files.filter(f => f.id !== fileId) }
          : project
      )
    );
  };

  const addMessage = (projectId: string, message: Message) => {
    setProjects(prev =>
      prev.map(project =>
        project.id === projectId
          ? { ...project, messages: [...project.messages, message] }
          : project
      )
    );
  };

  const markMessageAsRead = (projectId: string, messageId: string) => {
    setProjects(prev =>
      prev.map(project =>
        project.id === projectId
          ? {
              ...project,
              messages: project.messages.map(msg =>
                msg.id === messageId ? { ...msg, read: true } : msg
              )
            }
          : project
      )
    );
  };

  const addMeeting = (projectId: string, meeting: Meeting) => {
    setProjects(prev =>
      prev.map(project =>
        project.id === projectId
          ? { ...project, meetings: [...project.meetings, meeting] }
          : project
      )
    );
  };

  const updateMeeting = (projectId: string, meetingId: string, updates: Partial<Meeting>) => {
    setProjects(prev =>
      prev.map(project =>
        project.id === projectId
          ? {
              ...project,
              meetings: project.meetings.map(meeting =>
                meeting.id === meetingId ? { ...meeting, ...updates } : meeting
              )
            }
          : project
      )
    );
  };

  const getUser = (userId: string) => {
    return users.find(u => u.id === userId);
  };

  const getTopic = (topicId: string) => {
    return topics.find(t => t.id === topicId);
  };

  const getProject = (projectId: string) => {
    return projects.find(p => p.id === projectId);
  };

  const getTopicSlotInfo = (topicId: string) => {
    const topic = topics.find(t => t.id === topicId);
    if (!topic) return { current: 0, max: 0, isFull: false };

    const approvedCount = applications.filter(
      app => app.topicId === topicId && app.status === 'approved'
    ).length;

    return {
      current: approvedCount,
      max: topic.maxStudents,
      isFull: approvedCount >= topic.maxStudents
    };
  };

  return (
    <DataContext.Provider
      value={{
        topics,
        applications,
        projects,
        users,
        addTopic,
        updateTopic,
        deleteTopic,
        addApplication,
        updateApplicationStatus,
        getApplicationsByTopic,
        getApplicationsByStudent,
        addProject,
        updateProject,
        getProjectsByStudent,
        getProjectsBySupervisor,
        toggleMilestone,
        addMilestone,
        addFile,
        deleteFile,
        addMessage,
        markMessageAsRead,
        addMeeting,
        updateMeeting,
        getUser,
        getTopic,
        getProject,
        getTopicSlotInfo
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
