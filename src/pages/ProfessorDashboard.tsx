import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { CreateTopicModal } from '../components/CreateTopicModal';
import { FileText, Users, CheckCircle, XCircle, Clock, Plus, ExternalLink, Calendar, Eye, EyeOff } from 'lucide-react';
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
        {/* Statistici */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200 flex justify-between items-center">
            <div>
              <p className="text-slate-600 text-sm font-medium">Teme Publicate</p>
              <p className="text-3xl font-bold text-slate-800 mt-2">{myTopics.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="text-blue-600" size={24} />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200 flex justify-between items-center">
            <div>
              <p className="text-slate-600 text-sm font-medium">Total Aplicații</p>
              <p className="text-3xl font-bold text-slate-800 mt-2">{myApplications.length}</p>
            </div>
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
              <Users className="text-indigo-600" size={24} />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200 flex justify-between items-center">
            <div>
              <p className="text-slate-600 text-sm font-medium">În Așteptare</p>
              <p className="text-3xl font-bold text-slate-800 mt-2">{pendingCount}</p>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <Clock className="text-amber-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200">
          {/* Tabs */}
          <div className="border-b border-slate-200 flex items-center justify-between p-2">
            <div className="flex">
              <button
                onClick={() => setActiveTab('topics')}
                className={`px-6 py-3 font-medium transition-colors ${
                  activeTab === 'topics' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-600 hover:text-slate-800'
                }`}
              >
                Temele Mele
              </button>
              <button
                onClick={() => setActiveTab('applications')}
                className={`px-6 py-3 font-medium transition-colors relative ${
                  activeTab === 'applications' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-600 hover:text-slate-800'
                }`}
              >
                Aplicații Studenți
                {pendingCount > 0 && (
                  <span className="absolute top-2 right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {pendingCount}
                  </span>
                )}
              </button>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Plus size={20} />
              Temă Nouă
            </button>
          </div>

          <div className="p-6">
            {/* Tab Teme */}
            {activeTab === 'topics' && (
              <div className="space-y-4">
                {myTopics.length === 0 ? (
                  <div className="text-center py-12 text-slate-500">Nu ai creat nicio temă încă.</div>
                ) : (
                  myTopics.map((topic) => {
                    const slotInfo = getTopicSlotInfo(topic.id);
                    return (
                      <div key={topic.id} className="p-6 border border-slate-200 rounded-lg hover:border-blue-300 transition-colors">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-xl font-bold text-slate-800">{topic.title}</h3>
                              {topic.visibility === 'private' ? (
                                <span className="flex items-center gap-1 px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded"><EyeOff size={12}/> Privat</span>
                              ) : (
                                <span className="flex items-center gap-1 px-2 py-1 bg-green-50 text-green-600 text-xs rounded"><Eye size={12}/> Public</span>
                              )}
                              <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded uppercase">{topic.level}</span>
                            </div>
                            <p className="text-slate-600 mb-2">{topic.description}</p>
                            
                            {/* Detalii specifice Profesor (Obiective, Resurse) */}
                            {topic.objectives && (
                              <div className="mb-2 bg-slate-50 p-3 rounded text-sm">
                                <span className="font-semibold block mb-1">Obiective:</span>
                                {topic.objectives}
                              </div>
                            )}
                            
                            <div className="flex flex-wrap gap-4 text-sm text-slate-500 mt-3">
                                {topic.deadline && (
                                    <span className="flex items-center gap-1 text-red-600"><Calendar size={14}/> Deadline: {new Date(topic.deadline).toLocaleDateString()}</span>
                                )}
                                <span>Locuri ocupate: <b>{slotInfo.current} / {topic.maxStudents}</b></span>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                              {topic.tags.map((tag, i) => (
                                <span key={i} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">{tag}</span>
                              ))}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {/* Tab Aplicații */}
            {activeTab === 'applications' && (
              <div className="space-y-4">
                {myApplications.length === 0 ? (
                  <div className="text-center py-12 text-slate-500">Nicio aplicație primită.</div>
                ) : (
                  myApplications.map((app) => (
                    <div key={app.id} className="p-6 border border-slate-200 rounded-lg bg-white">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                              {getStudentName(app.studentId).charAt(0)}
                            </div>
                            <div>
                              <h4 className="font-bold text-slate-800">{getStudentName(app.studentId)}</h4>
                              <p className="text-xs text-slate-500">Aplicat: {new Date(app.appliedAt).toLocaleDateString()}</p>
                            </div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                            app.status === 'approved' ? 'bg-green-100 text-green-700' :
                            app.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                            {app.status === 'pending' ? 'În așteptare' : app.status.toUpperCase()}
                        </div>
                      </div>

                      <div className="mb-4">
                          <p className="text-sm text-slate-500 mb-1">Tema aleasă:</p>
                          <p className="font-medium text-slate-800">{getTopicTitle(app.topicId)}</p>
                      </div>

                      <div className="bg-slate-50 p-4 rounded-lg mb-4">
                        <p className="text-sm text-slate-600 italic">"{app.motivation}"</p>
                      </div>

                      {/* Link-uri CV si Portofoliu */}
                      <div className="flex gap-4 mb-4">
                        {app.cvUrl && (
                            <a href={app.cvUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-blue-600 text-sm hover:underline">
                                <ExternalLink size={14} /> Vezi CV
                            </a>
                        )}
                        {app.portfolioUrl && (
                            <a href={app.portfolioUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-purple-600 text-sm hover:underline">
                                <ExternalLink size={14} /> Vezi Portofoliu
                            </a>
                        )}
                      </div>

                      {app.status === 'pending' && (
                        <div className="flex gap-3 mt-4 border-t pt-4">
                          <button onClick={() => handleApplicationStatus(app.id, 'approved')} className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                            <CheckCircle size={18} /> Acceptă
                          </button>
                          <button onClick={() => handleApplicationStatus(app.id, 'rejected')} className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                            <XCircle size={18} /> Respinge
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <CreateTopicModal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} />
    </Layout>
  );
};