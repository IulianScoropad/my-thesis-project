import React from 'react';
import { Layout } from '../components/Layout';
import { Users, Mail, BookOpen, ArrowLeft, ExternalLink } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { useNavigate } from 'react-router-dom';
import { mockUsers, additionalStudents } from '../mockData';
import { MessageCircle } from 'lucide-react'; // Adaugă iconița
import { ChatWidget } from '../components/ChatWidget'; // Importă widgetul
import { Project } from '../types'; // Import types


export const MyStudents: React.FC = () => {
  const { currentUser } = useAuth();
  const { topics, applications } = useData();
  const navigate = useNavigate();

  const myTopics = topics.filter(topic => topic.supervisorId === currentUser?.id);
  const myTopicIds = new Set(myTopics.map(t => t.id));
  const { projects } = useData(); // Adu projects din context
  const [activeProject, setActiveProject] = React.useState<Project | null>(null); // State pentru chat

  // Funcție pentru a găsi proiectul studentului
  const handleOpenChat = (studentId: string) => {
    const project = projects.find(p => p.studentId === studentId && p.supervisorId === currentUser?.id);
    if (project) setActiveProject(project);
  };

  // Găsim studenții aprobați
  const acceptedApplications = applications.filter(
    app => myTopicIds.has(app.topicId) && app.status === 'approved'
  );

  const getStudentName = (studentId: string) => {
    const student = mockUsers.find(u => u.id === studentId);
    if (student) return student.name;
    const additional = additionalStudents.find(s => s.id === studentId);
    return additional?.name || 'Unknown Student';
  };

  const getStudentEmail = (studentId: string) => {
    const student = mockUsers.find(u => u.id === studentId);
    return student?.email || 'student@univ.tms.ro';
  };

  const getTopicTitle = (topicId: string) => {
    return topics.find(t => t.id === topicId)?.title || 'Unknown Topic';
  };

  return (
    <Layout title="Studenții Mei">
      <div className="max-w-7xl mx-auto">
        <button onClick={() => navigate('/dashboard')} className="mb-6 flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium">
          <ArrowLeft size={20} /> Înanpoi la Dashboard
        </button>

        <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm border border-slate-200 mb-8 p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="text-green-600" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Studenți în Coordonare</h2>
              <p className="text-slate-600">Listă cu studenții acceptați pentru teze de licență/disertație sau cercetare.</p>
            </div>
        </div>

        {acceptedApplications.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm border border-slate-200 p-12 text-center">
              <Users className="mx-auto text-slate-300 mb-4" size={64} />
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Nu ai studenți încă</h3>
              <p className="text-slate-600">Aici vor apărea studenții după ce le aprobi aplicațiile.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {acceptedApplications.map((app) => (
              <div key={app.id} className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Avatar si Info Student */}
                  <div className="flex items-start gap-4 min-w-[200px]">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                        {getStudentName(app.studentId).charAt(0)}
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-800">{getStudentName(app.studentId)}</h3>
                        <div className="flex items-center gap-2 text-slate-600 text-sm mt-1">
                          <Mail size={14} /> {getStudentEmail(app.studentId)}
                        </div>
                    </div>
                  </div>


                  {/* Detalii Tema */}
                  <div className="flex-1 border-l border-slate-100 md:pl-6">
                    <div className="bg-slate-50 rounded-lg p-4 mb-4">
                      <div className="flex items-center gap-2 mb-1">
                        <BookOpen size={16} className="text-blue-600" />
                        <span className="font-semibold text-slate-800 text-sm">Tema Alocată</span>
                      </div>
                      <p className="text-slate-800 font-medium">{getTopicTitle(app.topicId)}</p>
                    </div>

                    <div className="mb-4">
                      <p className="text-xs font-bold text-slate-500 uppercase mb-1">Motivație la aplicare</p>
                      <p className="text-slate-600 text-sm italic">"{app.motivation}"</p>
                    </div>

                    {/* Link-uri Utile */}
                    <div className="flex gap-4 pt-2 border-t border-slate-100">
                        {app.cvUrl && (
                            <a href={app.cvUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-blue-600 text-sm hover:underline">
                                <ExternalLink size={14} /> CV Student
                            </a>
                        )}
                        {app.portfolioUrl && (
                            <a href={app.portfolioUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-purple-600 text-sm hover:underline">
                                <ExternalLink size={14} /> Portofoliu
                            </a>
                        )}
                    </div>
                    <button 
                  onClick={() => handleOpenChat(app.studentId)}
                  className="absolute top-6 right-6 btn-grad p-2 rounded-full shadow-lg hover:scale-105 transition-transform"
                  title="Deschide Chat & Evaluare"
                >
                  <MessageCircle size={20} className="text-white" />
                </button>
                  </div>
                </div>
                
              </div>
            ))}
          </div>
        )}
      </div>
      {activeProject && (
        <ChatWidget project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </Layout>
  );
};