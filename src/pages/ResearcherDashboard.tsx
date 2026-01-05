import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { CreateTopicModal } from '../components/CreateTopicModal';
import { CreateProjectModal } from '../components/CreateProjectModal';
import { 
  FlaskConical, CheckCircle, Circle, FileText, Calendar, Plus, BookOpen, 
  Users, Clock, XCircle, ExternalLink, Eye, EyeOff 
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { Project, ApplicationStatus } from '../types';
import { mockUsers, additionalStudents } from '../mockData';

export const ResearcherDashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const { topics, projects, applications, updateApplicationStatus, toggleMilestone, addMilestone, getTopicSlotInfo } = useData();
  
  // State pentru Tab-uri
  const [activeTab, setActiveTab] = useState<'dashboard' | 'applications'>('dashboard');
  
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showCreateProjectModal, setShowCreateProjectModal] = useState(false);
  const [showAddMilestone, setShowAddMilestone] = useState(false);
  const [newMilestoneTitle, setNewMilestoneTitle] = useState('');
  const [newMilestoneDueDate, setNewMilestoneDueDate] = useState('');

  // Filtrare date
  const myTopics = topics.filter(topic => topic.supervisorId === currentUser?.id);
  const myProjects = projects.filter(project => project.researcherId === currentUser?.id);
  
  // Filtrare aplicații pentru temele cercetătorului
  const myApplications = applications.filter(app =>
    myTopics.some(topic => topic.id === app.topicId)
  );
  const pendingCount = myApplications.filter(app => app.status === 'pending').length;

  // Funcții helper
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

  const handleToggleMilestone = (projectId: string, milestoneId: string) => {
    toggleMilestone(projectId, milestoneId);
    if (selectedProject?.id === projectId) {
      const updatedProject = projects.find(p => p.id === projectId);
      if (updatedProject) {
        setSelectedProject(updatedProject);
      }
    }
  };

  const handleAddMilestone = () => {
    if (!selectedProject || !newMilestoneTitle || !newMilestoneDueDate) return;

    const newMilestone = {
      id: `m-${Date.now()}`,
      title: newMilestoneTitle,
      completed: false,
      dueDate: newMilestoneDueDate
    };

    addMilestone(selectedProject.id, newMilestone);
    setNewMilestoneTitle('');
    setNewMilestoneDueDate('');
    setShowAddMilestone(false);

    const updatedProject = projects.find(p => p.id === selectedProject.id);
    if (updatedProject) {
      setSelectedProject({ ...updatedProject, milestones: [...updatedProject.milestones, newMilestone] });
    }
  };

  const totalMilestones = myProjects.reduce(
    (sum, project) => sum + project.milestones.length,
    0
  );

  const completedMilestones = myProjects.reduce(
    (sum, project) =>
      sum + project.milestones.filter(m => m.completed).length,
    0
  );

  return (
    <Layout title="Research Dashboard">
      <div className="max-w-7xl mx-auto">
        {/* Statistici Generale */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Research Topics</p>
                <p className="text-3xl font-bold text-slate-800 mt-2">{myTopics.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <BookOpen className="text-blue-600" size={24} />
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Active Projects</p>
                <p className="text-3xl font-bold text-slate-800 mt-2">{myProjects.length}</p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <FlaskConical className="text-indigo-600" size={24} />
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Pending Apps</p>
                <p className="text-3xl font-bold text-slate-800 mt-2">{pendingCount}</p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <Users className="text-amber-600" size={24} />
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Completion Rate</p>
                <p className="text-3xl font-bold text-slate-800 mt-2">
                  {totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0}%
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="text-green-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Meniu Tab-uri */}
        <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm border border-white/20 mb-8 overflow-hidden">
          <div className="flex p-2 gap-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex-1 px-6 py-3 font-medium transition-all rounded-lg ${
                activeTab === 'dashboard' 
                  ? 'bg-blue-50 text-blue-700 shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              Activitate Cercetare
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

        {/* --- CONTINUT TAB: DASHBOARD (Teme Cercetare + Proiecte) --- */}
        {activeTab === 'dashboard' && (
          <>
            {/* Lista Teme Cercetare (STIL NOU) */}
            <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm border border-white/20 mb-8">
              <div className="p-6 border-b border-slate-200/50 flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-800">My Research Topics</h3>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="px-6 py-2.5 btn-grad text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                >
                  <Plus size={18} />
                  Create Research
                </button>
              </div>
              <div className="p-6">
                {myTopics.length === 0 ? (
                  <div className="text-center py-12">
                    <BookOpen className="mx-auto text-slate-300 mb-4" size={48} />
                    <p className="text-slate-500 mb-4">No research topics yet</p>
                    <button onClick={() => setShowCreateModal(true)} className="btn-grad text-white px-6 py-2 rounded-lg">
                      Create First Research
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Lista Proiecte Active */}
              <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm border border-white/20">
                <div className="p-6 border-b border-slate-200/50 flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-800">Research Projects</h3>
                  <button
                    onClick={() => setShowCreateProjectModal(true)}
                    className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center gap-1"
                  >
                    <Plus size={16} /> New
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  {myProjects.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => setSelectedProject(project)}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                        selectedProject?.id === project.id
                          ? 'border-indigo-600 bg-indigo-50'
                          : 'border-slate-200 hover:border-indigo-300 bg-white'
                      }`}
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                          <FlaskConical className="text-white" size={20} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-slate-800 truncate">{project.title}</h4>
                          <p className="text-xs text-slate-500 mt-1">Student: {getStudentName(project.studentId)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span>{project.milestones.filter(m => m.completed).length}/{project.milestones.length} milestones</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Workspace Proiect */}
              <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm border border-white/20">
                {selectedProject ? (
                  <>
                    <div className="p-6 border-b border-slate-200/50">
                      <h3 className="text-lg font-semibold text-slate-800 mb-1">Project Workspace</h3>
                      <p className="text-sm text-slate-600 font-medium">{selectedProject.title}</p>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                          <CheckCircle size={18} className="text-indigo-600" /> Milestones
                        </h4>
                        <button
                          onClick={() => setShowAddMilestone(!showAddMilestone)}
                          className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs font-bold hover:bg-indigo-200"
                        >
                          + Add
                        </button>
                      </div>

                      {showAddMilestone && (
                        <div className="mb-4 p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                          <input
                            type="text"
                            placeholder="Titlu..."
                            value={newMilestoneTitle}
                            onChange={(e) => setNewMilestoneTitle(e.target.value)}
                            className="w-full p-2 border rounded mb-2 text-sm"
                          />
                          <input
                            type="date"
                            value={newMilestoneDueDate}
                            onChange={(e) => setNewMilestoneDueDate(e.target.value)}
                            className="w-full p-2 border rounded mb-2 text-sm"
                          />
                          <button onClick={handleAddMilestone} className="w-full bg-indigo-600 text-white py-1 rounded text-sm">Salvează</button>
                        </div>
                      )}

                      <div className="space-y-2 mb-6">
                        {selectedProject.milestones.map((milestone) => (
                          <button
                            key={milestone.id}
                            onClick={() => handleToggleMilestone(selectedProject.id, milestone.id)}
                            className={`w-full flex items-start gap-3 p-3 rounded-lg border text-left transition-all ${
                              milestone.completed ? 'bg-green-50 border-green-200' : 'bg-white border-slate-200'
                            }`}
                          >
                            {milestone.completed ? <CheckCircle size={16} className="text-green-600 mt-1"/> : <Circle size={16} className="text-slate-400 mt-1"/>}
                            <div>
                              <p className={`text-sm font-medium ${milestone.completed ? 'text-green-800 line-through' : 'text-slate-800'}`}>{milestone.title}</p>
                              <p className="text-xs text-slate-500">Termen: {new Date(milestone.dueDate).toLocaleDateString()}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="p-6 flex items-center justify-center h-full min-h-[300px]">
                    <div className="text-center text-slate-500">
                      <FlaskConical size={48} className="mx-auto mb-4 text-slate-300" />
                      <p>Selectează un proiect pentru a vedea detaliile</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* --- CONTINUT TAB: APLICAȚII --- */}
        {activeTab === 'applications' && (
          <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm border border-white/20 p-6">
            <h3 className="text-xl font-bold text-slate-800 mb-6">Aplicații Primite</h3>
            <div className="space-y-4">
              {myApplications.length === 0 ? (
                <div className="text-center py-12 text-slate-500">Nicio aplicație primită momentan.</div>
              ) : (
                myApplications.map((app) => (
                  <div key={app.id} className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                            {getStudentName(app.studentId).charAt(0)}
                          </div>
                          <div>
                            <h4 className="font-bold text-lg text-slate-800">{getStudentName(app.studentId)}</h4>
                            <p className="text-sm text-slate-500">Aplicat pe: {new Date(app.appliedAt).toLocaleDateString()}</p>
                          </div>
                      </div>
                      <div className={`px-4 py-1.5 rounded-full text-sm font-bold tracking-wide ${
                          app.status === 'approved' ? 'bg-green-100 text-green-700' :
                          app.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                          {app.status === 'pending' ? 'ÎN AȘTEPTARE' : app.status.toUpperCase()}
                      </div>
                    </div>

                    <div className="mb-4 pl-1">
                        <p className="text-sm font-semibold text-slate-500 uppercase mb-1">Tema de cercetare:</p>
                        <p className="font-bold text-slate-800 text-lg">{getTopicTitle(app.topicId)}</p>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-lg mb-4 border border-slate-100">
                      <p className="text-sm text-slate-600 italic">"{app.motivation}"</p>
                    </div>

                    <div className="flex gap-6 mb-6">
                      {app.cvUrl && (
                          <a href={app.cvUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-600 font-medium hover:underline hover:text-blue-700 transition-colors">
                              <ExternalLink size={16} /> Vezi CV
                          </a>
                      )}
                      {app.portfolioUrl && (
                          <a href={app.portfolioUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-purple-600 font-medium hover:underline hover:text-purple-700 transition-colors">
                              <ExternalLink size={16} /> Vezi Portofoliu
                          </a>
                      )}
                    </div>

                    {app.status === 'pending' && (
                      <div className="flex gap-4 border-t pt-4">
                        <button onClick={() => handleApplicationStatus(app.id, 'approved')} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold shadow-md hover:shadow-lg transition-all">
                          <CheckCircle size={20} /> Acceptă Aplicarea
                        </button>
                        <button onClick={() => handleApplicationStatus(app.id, 'rejected')} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white border-2 border-red-100 text-red-600 rounded-lg hover:bg-red-50 font-semibold transition-all">
                          <XCircle size={20} /> Respinge
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      <CreateTopicModal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} />
      <CreateProjectModal isOpen={showCreateProjectModal} onClose={() => setShowCreateProjectModal(false)} />
    </Layout>
  );
};