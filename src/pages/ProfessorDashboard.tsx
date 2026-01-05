import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { CreateTopicModal } from '../components/CreateTopicModal';
import { FileText, Users, CheckCircle, XCircle, Clock, Plus, ExternalLink, Calendar, Eye, EyeOff, BookOpen } from 'lucide-react';
import { additionalStudents, mockUsers } from '../mockData';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { ApplicationStatus } from '../types';

export const ProfessorDashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const { topics, applications, updateApplicationStatus, getTopicSlotInfo } = useData();
  const [activeTab, setActiveTab] = useState<'topics' | 'applications'>('topics');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Filtrare teme și aplicații
  const myTopics = topics.filter(topic => topic.supervisorId === currentUser?.id);
  const myApplications = applications.filter(app =>
    myTopics.some(topic => topic.id === app.topicId)
  );

  const handleApplicationStatus = (appId: string, status: ApplicationStatus) => {
    updateApplicationStatus(appId, status);
  };

  const getStudentName = (studentId: string) => {
    const student = mockUsers.find(u => u.id === studentId);
    if (student) return student.name;
    const additional = additionalStudents.find(s => s.id === studentId);
    return additional?.name || 'Unknown Student';
  };

  const getTopicTitle = (topicId: string) => {
    return topics.find(t => t.id === topicId)?.title || 'Unknown Topic';
  };

  const pendingCount = myApplications.filter(app => app.status === 'pending').length;

  return (
    <Layout title="Professor Dashboard">
      <div className="max-w-7xl mx-auto">
        {/* Statistici - Stil Glassmorphism */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm p-6 border border-white/20">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-slate-600 text-sm font-medium">Teme Publicate</p>
                <p className="text-3xl font-bold text-slate-800 mt-2">{myTopics.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="text-blue-600" size={24} />
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm p-6 border border-white/20">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-slate-600 text-sm font-medium">Total Aplicații</p>
                <p className="text-3xl font-bold text-slate-800 mt-2">{myApplications.length}</p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Users className="text-indigo-600" size={24} />
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm p-6 border border-white/20">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-slate-600 text-sm font-medium">În Așteptare</p>
                <p className="text-3xl font-bold text-slate-800 mt-2">{pendingCount}</p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <Clock className="text-amber-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* --- BLOC NOU: TAB-URI SEPARATE --- */}
        <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm border border-white/20 mb-8 overflow-hidden">
          <div className="flex p-2 gap-2">
            <button
              onClick={() => setActiveTab('topics')}
              className={`flex-1 px-6 py-3 font-medium transition-all rounded-lg ${
                activeTab === 'topics' 
                  ? 'bg-blue-50 text-blue-700 shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              Temele Mele
            </button>
            <button
              onClick={() => setActiveTab('applications')}
              className={`flex-1 px-6 py-3 font-medium transition-all rounded-lg relative ${
                activeTab === 'applications' 
                  ? 'bg-blue-50 text-blue-700 shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              Aplicații Studenți
              {pendingCount > 0 && (
                <span className="absolute top-3 right-4 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center border border-white shadow-sm">
                  {pendingCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* --- CONȚINUT TAB: TEME --- */}
        {activeTab === 'topics' && (
          <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm border border-white/20">
            <div className="p-6 border-b border-slate-200/50 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-800">Lista Teme Propuse</h3>
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-6 py-2.5 btn-grad text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
              >
                <Plus size={18} />
                Temă Nouă
              </button>
            </div>
            
            <div className="p-6">
              {myTopics.length === 0 ? (
                <div className="text-center py-16">
                  <BookOpen className="mx-auto text-slate-300 mb-4" size={64} />
                  <h3 className="text-xl font-bold text-slate-700 mb-2">Nu ai publicat nicio temă</h3>
                  <p className="text-slate-500 mb-6">Începe prin a crea o temă de licență sau disertație pentru studenți.</p>
                  <button onClick={() => setShowCreateModal(true)} className="text-blue-600 font-semibold hover:underline">
                    Creează prima temă &rarr;
                  </button>
                </div>
              ) : (
                <div className="grid gap-6">
                  {myTopics.map((topic) => {
                    const slotInfo = getTopicSlotInfo(topic.id);
                    return (
                      <div key={topic.id} className="group p-6 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all duration-300">
                        <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-3 mb-3">
                              <h3 className="text-xl font-bold text-slate-800 group-hover:text-blue-700 transition-colors">
                                {topic.title}
                              </h3>
                              <div className="flex gap-2">
                                {topic.visibility === 'private' ? (
                                  <span className="flex items-center gap-1 px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full border border-slate-200">
                                    <EyeOff size={12}/> Privat
                                  </span>
                                ) : (
                                  <span className="flex items-center gap-1 px-2.5 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full border border-green-100">
                                    <Eye size={12}/> Public
                                  </span>
                                )}
                                <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full uppercase border border-blue-100">
                                  {topic.level}
                                </span>
                              </div>
                            </div>
                            
                            <p className="text-slate-600 mb-4 leading-relaxed">{topic.description}</p>
                            
                            {topic.objectives && (
                              <div className="mb-4 bg-slate-50/80 p-4 rounded-lg border border-slate-100 text-sm">
                                <span className="font-semibold block mb-1 text-slate-700 flex items-center gap-2">
                                  <CheckCircle size={14} className="text-blue-500"/> Obiective:
                                </span>
                                <p className="text-slate-600 pl-6">{topic.objectives}</p>
                              </div>
                            )}
                            
                            <div className="flex flex-wrap gap-2 mb-4">
                              {topic.tags.map((tag, i) => (
                                <span key={i} className="px-3 py-1 bg-white border border-slate-200 text-slate-600 text-xs rounded-full shadow-sm">
                                  #{tag}
                                </span>
                              ))}
                            </div>

                            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 pt-4 border-t border-slate-100">
                              {topic.deadline && (
                                <span className="flex items-center gap-1.5 text-red-600 font-medium bg-red-50 px-2 py-1 rounded">
                                  <Calendar size={14}/> Deadline: {new Date(topic.deadline).toLocaleDateString()}
                                </span>
                              )}
                              <span className="flex items-center gap-1.5">
                                <Users size={14} /> Locuri: <b className="text-slate-800">{slotInfo.current} / {topic.maxStudents}</b>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* --- CONȚINUT TAB: APLICAȚII --- */}
        {activeTab === 'applications' && (
          <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm border border-white/20">
            <div className="p-6 border-b border-slate-200/50">
              <h3 className="text-xl font-bold text-slate-800">Aplicații Primite</h3>
            </div>
            <div className="p-6">
              {myApplications.length === 0 ? (
                <div className="text-center py-16 text-slate-500">
                  <Users className="mx-auto text-slate-300 mb-4" size={64} />
                  <p className="text-lg font-medium">Nicio aplicație primită momentan.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {myApplications.map((app) => (
                    <div key={app.id} className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300">
                      <div className="flex flex-col md:flex-row items-start justify-between gap-4 mb-6">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-md">
                            {getStudentName(app.studentId).charAt(0)}
                          </div>
                          <div>
                            <h4 className="font-bold text-lg text-slate-800">{getStudentName(app.studentId)}</h4>
                            <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                              <Calendar size={14} /> Aplicat: {new Date(app.appliedAt).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <div className={`px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase shadow-sm ${
                          app.status === 'approved' ? 'bg-green-100 text-green-700 border border-green-200' :
                          app.status === 'rejected' ? 'bg-red-100 text-red-700 border border-red-200' : 
                          'bg-amber-100 text-amber-700 border border-amber-200'
                        }`}>
                          {app.status === 'pending' ? 'În așteptare' : app.status}
                        </div>
                      </div>

                      <div className="mb-5 pl-2 border-l-4 border-blue-500">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Subiect Ales</p>
                        <p className="font-bold text-slate-800 text-lg">{getTopicTitle(app.topicId)}</p>
                      </div>

                      <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 mb-6 relative">
                        <span className="absolute top-4 left-4 text-4xl text-slate-200 font-serif">"</span>
                        <p className="text-slate-700 italic relative z-10 px-4">{app.motivation}</p>
                      </div>

                      <div className="flex flex-wrap gap-4 mb-6">
                        {app.cvUrl && (
                          <a href={app.cvUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg font-medium hover:bg-blue-100 transition-colors">
                            <ExternalLink size={16} /> Vizualizează CV
                          </a>
                        )}
                        {app.portfolioUrl && (
                          <a href={app.portfolioUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-purple-50 text-purple-700 rounded-lg font-medium hover:bg-purple-100 transition-colors">
                            <ExternalLink size={16} /> Vezi Portofoliu
                          </a>
                        )}
                      </div>

                      {app.status === 'pending' && (
                        <div className="flex gap-4 border-t pt-5">
                          <button 
                            onClick={() => handleApplicationStatus(app.id, 'approved')} 
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 font-semibold shadow-md hover:shadow-lg transition-all"
                          >
                            <CheckCircle size={20} /> Acceptă Candidatul
                          </button>
                          <button 
                            onClick={() => handleApplicationStatus(app.id, 'rejected')} 
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white border-2 border-red-100 text-red-600 rounded-xl hover:bg-red-50 hover:border-red-200 font-semibold transition-all"
                          >
                            <XCircle size={20} /> Respinge
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <CreateTopicModal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} />
    </Layout>
  );
};