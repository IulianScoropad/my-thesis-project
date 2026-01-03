import { User, Topic, Application, Project } from './types';

export const mockUsers: User[] = [
  {
    id: 'prof-1',
    name: 'Prof. Ion Popescu',
    email: 'ion.popescu@univ.tms.ro',
    password: 'admin123',
    role: 'professor',
    department: 'Computer Science'
  },
  {
    id: 'res-1',
    name: 'Dr. Elena Dumitrache',
    email: 'elena.dumitrache@research.tms.ro',
    password: 'research123',
    role: 'researcher',
    department: 'AI Research Lab'
  },
  {
    id: 'student-1',
    name: 'Ioana Ionescu',
    email: 'ioana.ionescu@student.tms.ro',
    password: 'student123',
    role: 'student',
    department: 'Computer Science'
  }
];

export const mockTopics: Topic[] = [
  {
    id: 'topic-1',
    title: 'Machine Learning Applications in Healthcare',
    description: 'Explore the use of ML algorithms for disease prediction and patient care optimization.',
    type: 'thesis',
    supervisorId: 'prof-1',
    tags: ['Machine Learning', 'Healthcare', 'Data Science'],
    availableSlots: 2,
    createdAt: '2024-01-15'
  },
  {
    id: 'topic-2',
    title: 'Blockchain Technology for Supply Chain Management',
    description: 'Research and implement a blockchain-based solution for transparent supply chain tracking.',
    type: 'thesis',
    supervisorId: 'prof-1',
    tags: ['Blockchain', 'Supply Chain', 'Distributed Systems'],
    availableSlots: 1,
    createdAt: '2024-01-20'
  },
  {
    id: 'topic-3',
    title: 'Natural Language Processing for Romanian Language',
    description: 'Develop NLP models specifically optimized for Romanian language understanding.',
    type: 'research',
    supervisorId: 'res-1',
    tags: ['NLP', 'AI', 'Romanian Language'],
    availableSlots: 3,
    createdAt: '2024-02-01'
  },
  {
    id: 'topic-4',
    title: 'Computer Vision for Autonomous Vehicles',
    description: 'Advanced research in object detection and scene understanding for self-driving cars.',
    type: 'research',
    supervisorId: 'res-1',
    tags: ['Computer Vision', 'Autonomous Systems', 'Deep Learning'],
    availableSlots: 2,
    createdAt: '2024-02-05'
  },
  {
    id: 'topic-5',
    title: 'Cybersecurity in IoT Devices',
    description: 'Investigate security vulnerabilities and develop protection mechanisms for IoT ecosystems.',
    type: 'thesis',
    supervisorId: 'prof-1',
    tags: ['Security', 'IoT', 'Network Security'],
    availableSlots: 1,
    createdAt: '2024-02-10'
  },
  {
    id: 'topic-6',
    title: 'Quantum Computing Algorithms',
    description: 'Research novel quantum algorithms for optimization problems.',
    type: 'research',
    supervisorId: 'res-1',
    tags: ['Quantum Computing', 'Algorithms', 'Optimization'],
    availableSlots: 1,
    createdAt: '2024-02-12'
  }
];

export const mockApplications: Application[] = [
  {
    id: 'app-1',
    topicId: 'topic-1',
    studentId: 'student-1',
    motivation: 'I am deeply interested in healthcare technology and have completed coursework in ML.',
    status: 'pending',
    appliedAt: '2024-02-15'
  },
  {
    id: 'app-2',
    topicId: 'topic-2',
    studentId: 'student-2',
    motivation: 'I have experience with blockchain development and am passionate about supply chain innovation.',
    status: 'pending',
    appliedAt: '2024-02-16'
  },
  {
    id: 'app-3',
    topicId: 'topic-5',
    studentId: 'student-3',
    motivation: 'Cybersecurity is my primary field of interest. I have participated in CTF competitions.',
    status: 'pending',
    appliedAt: '2024-02-17'
  }
];

export const mockProjects: Project[] = [
  {
    id: 'proj-1',
    title: 'Natural Language Processing for Romanian Language',
    description: 'Developing state-of-the-art NLP models for Romanian.',
    researcherId: 'res-1',
    milestones: [
      { id: 'm-1', title: 'Data Collection and Preprocessing', completed: true, dueDate: '2024-01-30' },
      { id: 'm-2', title: 'Model Training and Evaluation', completed: true, dueDate: '2024-02-28' },
      { id: 'm-3', title: 'Performance Optimization', completed: false, dueDate: '2024-03-31' },
      { id: 'm-4', title: 'Paper Submission', completed: false, dueDate: '2024-04-30' }
    ],
    files: [
      { id: 'f-1', name: 'dataset_v1.csv', uploadedAt: '2024-01-15', size: '2.4 GB' },
      { id: 'f-2', name: 'training_results.pdf', uploadedAt: '2024-02-20', size: '1.2 MB' },
      { id: 'f-3', name: 'model_architecture.py', uploadedAt: '2024-02-25', size: '45 KB' }
    ]
  },
  {
    id: 'proj-2',
    title: 'Computer Vision for Autonomous Vehicles',
    description: 'Advanced object detection and scene understanding research.',
    researcherId: 'res-1',
    milestones: [
      { id: 'm-5', title: 'Literature Review', completed: true, dueDate: '2024-02-15' },
      { id: 'm-6', title: 'Dataset Preparation', completed: false, dueDate: '2024-03-15' },
      { id: 'm-7', title: 'Algorithm Development', completed: false, dueDate: '2024-05-01' }
    ],
    files: [
      { id: 'f-4', name: 'literature_review.pdf', uploadedAt: '2024-02-14', size: '3.1 MB' }
    ]
  },
  {
    id: 'proj-3',
    title: 'Quantum Computing Algorithms',
    description: 'Research on quantum optimization algorithms.',
    researcherId: 'res-1',
    milestones: [
      { id: 'm-8', title: 'Theoretical Framework', completed: false, dueDate: '2024-04-01' },
      { id: 'm-9', title: 'Simulation Implementation', completed: false, dueDate: '2024-06-01' }
    ],
    files: []
  }
];

export const additionalStudents = [
  { id: 'student-2', name: 'Andrei Marinescu' },
  { id: 'student-3', name: 'Maria Georgescu' }
];
