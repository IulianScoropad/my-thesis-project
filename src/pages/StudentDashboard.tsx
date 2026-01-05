import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Search, FileText, Users, X, Briefcase } from 'lucide-react';
import { mockUsers } from '../mockData';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { Topic } from '../types';
import { ChatWidget } from '../components/ChatWidget'; // Import
import { MessageCircle, UploadCloud } from 'lucide-react'; // Import icons


export const StudentDashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const { topics, applications, addApplication, getTopicSlotInfo, projects, addFile } = useData();
  const [filter, setFilter] = useState<'all' | Topic['type']>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChatProject, setActiveChatProject] = useState<any | null>(null);
  // State pentru Modal Aplicare
  const [showModal, setShowModal] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [motivation, setMotivation] = useState('');
  const [cvUrl, setCvUrl] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');

  const filteredTopics = topics.filter(topic => {
    const matchesFilter = filter === 'all' || topic.type === filter;
    const matchesSearch =
      searchQuery === '' ||
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.description.toLowerCase().includes(searchQuery.toLowerCase());
    const slotInfo = getTopicSlotInfo(topic.id);
    return matchesFilter && matchesSearch && !slotInfo.isFull;
  });

  const myApplications = applications.filter(app => app.studentId === currentUser?.id);
  const myProjects = projects.filter(p => p.studentId === currentUser?.id);

  const handleApplyClick = (topic: Topic) => {
    if (getTopicSlotInfo(topic.id).isFull) return;
    setSelectedTopic(topic);
    setShowModal(true);
  };

  const handleSubmitApplication = () => {
    if (!selectedTopic || !motivation.trim() || !currentUser) return;

    const newApplication = {
      id: `app-${Date.now()}`,
      topicId: selectedTopic.id,
      studentId: currentUser.id,
      motivation: motivation.trim(),
      cvUrl: cvUrl.trim(),
      portfolioUrl: portfolioUrl.trim(),
      status: 'pending' as const,
      appliedAt: new Date().toISOString()
    };

    addApplication(newApplication);
    setShowModal(false);
    setMotivation(''); setCvUrl(''); setPortfolioUrl('');
    setSelectedTopic(null);
  };

  const getSupervisorName = (supervisorId: string) => {
    return mockUsers.find(u => u.id === supervisorId)?.name || 'Unknown';
  };

  const getApplicationStatus = (topicId: string) => {
    return myApplications.find(app => app.topicId === topicId);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, project: any) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const newFile = {
        id: `f-${Date.now()}`,
        name: file.name,
        size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
        type: file.type,
        uploadedAt: new Date().toISOString(),
        uploadedBy: 'student',
        version: project.files.length + 1
      };
      addFile(project.id, newFile);
    }
  };

  return (
    <Layout title="Student Dashboard">
      <div className="max-w-7xl mx-auto">
        {/* Statistici */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm p-6 border border-slate-200">
             <div className="flex justify-between items-center">
                <div><p className="text-sm font-medium text-slate-600">Proiecte Active</p>
                <p className="text-3xl font-bold text-slate-800">{myProjects.length}</p></div>
                <Briefcase className="text-green-600" size={24} />
             </div>
          </div>
          <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm p-6 border border-slate-200">
             <div className="flex justify-between items-center">
                <div><p className="text-sm font-medium text-slate-600">Aplicații Trimise</p>
                <p className="text-3xl font-bold text-slate-800">{myApplications.length}</p></div>
                <Users className="text-indigo-600" size={24} />
             </div>
          </div>
          <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex justify-between items-center">
                <div><p className="text-sm font-medium text-slate-600">Disponibile</p>
                <p className="text-3xl font-bold text-slate-800">{filteredTopics.length}</p></div>
                <FileText className="text-blue-600" size={24} />
             </div>
          </div>
        </div>

        {/* Sectiune Proiecte Active (Workspace Link) */}
        {myProjects.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-8 p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Proiectele Mele (Workspace)</h3>
            <div className="grid gap-4">
              {myProjects.map(project => (
                <div key={project.id} className="p-4 border border-green-200 bg-green-50 rounded-lg flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-green-900">{project.title}</h4>
                    <p className="text-sm text-green-700">Coordonator: {getSupervisorName(project.supervisorId)}</p>
                    
                    {/* BUTON UPLOAD DRAFT */}
                    <div className="mt-2 flex items-center gap-2">
                      <label className="cursor-pointer bg-white text-green-700 px-3 py-1 rounded border border-green-300 text-xs font-bold hover:bg-green-100 flex items-center gap-1">
                        <UploadCloud size={14} /> Încarcă Draft / Raport
                        <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, project)} />
                      </label>
                      <span className="text-xs text-green-600 italic">Auto-Check Similaritate</span>
                    </div>
                  </div>

                  {/* BUTON DESCHIDERE CHAT */}
                  <button 
                    onClick={() => setActiveChatProject(project)}
                    className="btn-grad p-3 rounded-full shadow-lg"
                  >
                    <MessageCircle size={20} className="text-white" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Filtrare si Lista Teme */}
        <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 text-slate-400" size={20} />
              <input type="text" placeholder="Caută teme (ex: UX, ML)..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 p-3 border border-slate-200 rounded-lg" />
            </div>
            {/* Butoane Filtru */}
            <div className="flex gap-2">
                <button onClick={() => setFilter('all')} className={`px-4 py-2 rounded-lg ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-100'}`}>Toate</button>
                <button onClick={() => setFilter('thesis')} className={`px-4 py-2 rounded-lg ${filter === 'thesis' ? 'bg-blue-600 text-white' : 'bg-slate-100'}`}>Licență</button>
                <button onClick={() => setFilter('research')} className={`px-4 py-2 rounded-lg ${filter === 'research' ? 'bg-blue-600 text-white' : 'bg-slate-100'}`}>Cercetare</button>
            </div>
          </div>

          <div className="grid gap-6">
            {filteredTopics.map(topic => {
              const app = getApplicationStatus(topic.id);
              return (
                <div key={topic.id} className="p-6 border border-slate-200 rounded-xl hover:border-blue-300 transition-all">
                  <div className="flex justify-between mb-2">
                    <h3 className="text-xl font-bold text-slate-800">{topic.title}</h3>
                    <span className="px-3 py-1 bg-slate-100 text-xs rounded-full">{topic.level.toUpperCase()}</span>
                  </div>
                  <p className="text-slate-600 mb-4">{topic.description}</p>
                  
                  {app ? (
                    <div className={`p-3 rounded-lg text-center font-medium ${app.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {app.status === 'approved' ? 'Aplicație Acceptată' : 'Aplicație Trimisă'}
                    </div>
                  ) : (
                    <button onClick={() => handleApplyClick(topic)} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
                      Aplică Acum
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal Aplicare */}
      {showModal && selectedTopic && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl max-w-lg w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Aplică: {selectedTopic.title}</h3>
              <button onClick={() => setShowModal(false)}><X size={24} /></button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-1">Motivație</label>
                <textarea value={motivation} onChange={e => setMotivation(e.target.value)} className="w-full p-3 border rounded-lg" rows={4} placeholder="De ce vrei această temă?" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Link CV (Google Drive/LinkedIn)</label>
                <input type="text" value={cvUrl} onChange={e => setCvUrl(e.target.value)} className="w-full p-3 border rounded-lg" placeholder="https://..." />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Link Portofoliu (Github/Behance)</label>
                <input type="text" value={portfolioUrl} onChange={e => setPortfolioUrl(e.target.value)} className="w-full p-3 border rounded-lg" placeholder="https://..." />
              </div>
              
              <button onClick={handleSubmitApplication} disabled={motivation.length < 10} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50">
                Trimite Aplicația
              </button>
            </div>
          </div>
        </div>
      )}

      {activeChatProject && (
        <ChatWidget project={activeChatProject} onClose={() => setActiveChatProject(null)} />
      )}
    </Layout>
  );
};