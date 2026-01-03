import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { CreateTopicModal } from '../components/CreateTopicModal';
import { CreateProjectModal } from '../components/CreateProjectModal';
import { FlaskConical, CheckCircle, Circle, FileText, Calendar, Plus, BookOpen } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { Project } from '../types';

export const ResearcherDashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const { topics, projects, toggleMilestone, addMilestone } = useData();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showCreateProjectModal, setShowCreateProjectModal] = useState(false);
  const [showAddMilestone, setShowAddMilestone] = useState(false);
  const [newMilestoneTitle, setNewMilestoneTitle] = useState('');
  const [newMilestoneDueDate, setNewMilestoneDueDate] = useState('');

  const myTopics = topics.filter(topic => topic.supervisorId === currentUser?.id);
  const myProjects = projects.filter(
    project => project.researcherId === currentUser?.id
  );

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
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Research Topics</p>
                <p className="text-3xl font-bold text-slate-800 mt-2">
                  {myTopics.length}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <BookOpen className="text-blue-600" size={24} />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Active Projects</p>
                <p className="text-3xl font-bold text-slate-800 mt-2">
                  {myProjects.length}
                </p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <FlaskConical className="text-indigo-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Total Milestones</p>
                <p className="text-3xl font-bold text-slate-800 mt-2">
                  {totalMilestones}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="text-blue-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Completion Rate</p>
                <p className="text-3xl font-bold text-slate-800 mt-2">
                  {totalMilestones > 0
                    ? Math.round((completedMilestones / totalMilestones) * 100)
                    : 0}
                  %
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="text-green-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-8">
          <div className="p-6 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-800">My Research Topics</h3>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Plus size={20} />
              Create Research
            </button>
          </div>
          <div className="p-6">
            {myTopics.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="mx-auto text-slate-300 mb-4" size={48} />
                <p className="text-slate-500 mb-4">No research topics yet</p>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
                >
                  <Plus size={20} />
                  Create Your First Research
                </button>
              </div>
            ) : (
              <div className="grid gap-4">
                {myTopics.map((topic) => (
                  <div
                    key={topic.id}
                    className="p-5 border border-slate-200 rounded-lg hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-lg font-semibold text-slate-800">
                            {topic.title}
                          </h4>
                          <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-medium rounded-full">
                            Research Lab
                          </span>
                        </div>
                        <p className="text-slate-600 mb-3">{topic.description}</p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {topic.tags.map((tag, index) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <p className="text-sm text-slate-500">
                          Available Slots: <span className="font-medium">{topic.availableSlots}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200">
            <div className="p-6 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-800">Research Projects</h3>
              <button
                onClick={() => setShowCreateProjectModal(true)}
                className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center gap-1"
              >
                <Plus size={16} />
                New Project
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
                      : 'border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FlaskConical className="text-white" size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="font-semibold text-slate-800">{project.title}</h4>
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded whitespace-nowrap">
                          Research Lab
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-slate-500">
                      {project.milestones.filter(m => m.completed).length}/
                      {project.milestones.length} milestones
                    </span>
                    <span className="text-slate-500">
                      {project.files.length} files
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200">
            {selectedProject ? (
              <>
                <div className="p-6 border-b border-slate-200">
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">
                    Project Workspace
                  </h3>
                  <p className="text-sm text-slate-600">{selectedProject.title}</p>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                      <CheckCircle size={18} className="text-indigo-600" />
                      Milestones
                    </h4>
                    <button
                      onClick={() => setShowAddMilestone(!showAddMilestone)}
                      className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center gap-1"
                    >
                      <Plus size={16} />
                      Add
                    </button>
                  </div>

                  {showAddMilestone && (
                    <div className="mb-4 p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                      <input
                        type="text"
                        placeholder="Milestone title"
                        value={newMilestoneTitle}
                        onChange={(e) => setNewMilestoneTitle(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg mb-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                      <input
                        type="date"
                        value={newMilestoneDueDate}
                        onChange={(e) => setNewMilestoneDueDate(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg mb-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={handleAddMilestone}
                          className="flex-1 px-3 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => {
                            setShowAddMilestone(false);
                            setNewMilestoneTitle('');
                            setNewMilestoneDueDate('');
                          }}
                          className="flex-1 px-3 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-300 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="space-y-3 mb-8">
                    {selectedProject.milestones.map((milestone) => (
                      <button
                        key={milestone.id}
                        onClick={() => handleToggleMilestone(selectedProject.id, milestone.id)}
                        className={`w-full flex items-start gap-3 p-4 rounded-lg border transition-all ${
                          milestone.completed
                            ? 'bg-green-50 border-green-200 hover:bg-green-100'
                            : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {milestone.completed ? (
                          <CheckCircle
                            size={20}
                            className="text-green-600 flex-shrink-0 mt-0.5"
                          />
                        ) : (
                          <Circle
                            size={20}
                            className="text-slate-400 flex-shrink-0 mt-0.5"
                          />
                        )}
                        <div className="flex-1 text-left">
                          <p
                            className={`font-medium ${
                              milestone.completed ? 'text-green-900 line-through' : 'text-slate-800'
                            }`}
                          >
                            {milestone.title}
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            Due: {new Date(milestone.dueDate).toLocaleDateString()}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  <h4 className="text-sm font-semibold text-slate-800 mb-4 flex items-center gap-2">
                    <FileText size={18} className="text-indigo-600" />
                    Project Files
                  </h4>
                  {selectedProject.files.length > 0 ? (
                    <div className="space-y-2">
                      {selectedProject.files.map((file) => (
                        <div
                          key={file.id}
                          className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                              <FileText size={18} className="text-blue-600" />
                            </div>
                            <div>
                              <p className="font-medium text-slate-800 text-sm">
                                {file.name}
                              </p>
                              <p className="text-xs text-slate-500">
                                {file.size} • {new Date(file.uploadedAt).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-slate-500">
                      <FileText size={32} className="mx-auto mb-2 text-slate-300" />
                      <p className="text-sm">No files uploaded yet</p>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="p-6 flex items-center justify-center h-full">
                <div className="text-center text-slate-500">
                  <FlaskConical size={48} className="mx-auto mb-4 text-slate-300" />
                  <p>Select a project to view details</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <CreateTopicModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />

      <CreateProjectModal
        isOpen={showCreateProjectModal}
        onClose={() => setShowCreateProjectModal(false)}
      />
    </Layout>
  );
};
