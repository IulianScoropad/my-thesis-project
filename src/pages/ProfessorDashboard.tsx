import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { CreateTopicModal } from '../components/CreateTopicModal';
import { FileText, Users, CheckCircle, XCircle, Clock, Plus } from 'lucide-react';
import { additionalStudents, mockUsers } from '../mockData';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { ApplicationStatus } from '../types';

export const ProfessorDashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const { topics, applications, updateApplicationStatus, getTopicSlotInfo } = useData();
  const [activeTab, setActiveTab] = useState<'topics' | 'applications'>('topics');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const myTopics = topics.filter(topic => topic.supervisorId === currentUser?.id);
  const availableTopics = myTopics.filter(topic => !getTopicSlotInfo(topic.id).isFull);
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">My Topics</p>
                <p className="text-3xl font-bold text-slate-800 mt-2">
                  {myTopics.length}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="text-blue-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Total Applications</p>
                <p className="text-3xl font-bold text-slate-800 mt-2">
                  {myApplications.length}
                </p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Users className="text-indigo-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Pending Review</p>
                <p className="text-3xl font-bold text-slate-800 mt-2">
                  {pendingCount}
                </p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <Clock className="text-amber-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200">
          <div className="border-b border-slate-200">
            <div className="flex items-center justify-between">
              <div className="flex">
                <button
                  onClick={() => setActiveTab('topics')}
                  className={`px-6 py-4 font-medium transition-colors ${
                    activeTab === 'topics'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-slate-600 hover:text-slate-800'
                  }`}
                >
                  My Thesis Topics
                </button>
                <button
                  onClick={() => setActiveTab('applications')}
                className={`px-6 py-4 font-medium transition-colors relative ${
                  activeTab === 'applications'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-slate-600 hover:text-slate-800'
                }`}
              >
                Review Applications
                {pendingCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {pendingCount}
                  </span>
                )}
              </button>
              </div>
              <button
                onClick={() => setShowCreateModal(true)}
                className="mx-6 my-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Plus size={20} />
                Create Topic
              </button>
            </div>
          </div>

          <div className="p-6">
  {activeTab === 'topics' && (
              <div className="space-y-4">
                {availableTopics.length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className="mx-auto text-slate-300 mb-4" size={48} />
                    <p className="text-slate-500 mb-2">
                      {myTopics.length === 0 ? 'No topics created yet' : 'All your topics are full'}
                    </p>
                    <button
                      onClick={() => setShowCreateModal(true)}
                      className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
                    >
                      <Plus size={20} />
                      Create New Topic
                    </button>
                  </div>
                ) : (
                  availableTopics.map((topic) => {
                    const slotInfo = getTopicSlotInfo(topic.id);
                    return (
                      <div
                        key={topic.id}
                        className="p-6 border border-slate-200 rounded-lg hover:border-blue-300 transition-colors"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-slate-800 mb-2">
                              {topic.title}
                            </h3>
                            <p className="text-slate-600 mb-4">{topic.description}</p>
                            <div className="flex flex-wrap gap-2 mb-3">
                              {topic.tags.map((tag, index) => (
                                <span
                                  key={index}
                                  className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                              <p className="text-slate-500">
                                Students Accepted: <span className="font-medium text-slate-800">{slotInfo.current}/{slotInfo.max}</span>
                              </p>
                              <p className="text-slate-500">
                                Slots Available: <span className="font-medium text-green-600">{slotInfo.max - slotInfo.current}</span>
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {activeTab === 'applications' && (
              <div className="space-y-4">
                {myApplications.length === 0 ? (
                  <div className="text-center py-12">
                    <Users className="mx-auto text-slate-300 mb-4" size={48} />
                    <p className="text-slate-500">No applications yet</p>
                  </div>
                ) : (
                  myApplications.map((app) => (
                    <div
                      key={app.id}
                      className="p-6 border border-slate-200 rounded-lg"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium">
                              {getStudentName(app.studentId).charAt(0)}
                            </div>
                            <div>
                              <h4 className="font-semibold text-slate-800">
                                {getStudentName(app.studentId)}
                              </h4>
                              <p className="text-sm text-slate-500">
                                Applied on {new Date(app.appliedAt).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <p className="text-sm font-medium text-slate-700 mb-2">
                            Topic: {getTopicTitle(app.topicId)}
                          </p>
                          <p className="text-slate-600 bg-slate-50 p-4 rounded-lg">
                            <span className="font-medium">Motivation:</span> {app.motivation}
                          </p>
                        </div>
                      </div>

                      {app.status === 'pending' ? (
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleApplicationStatus(app.id, 'approved')}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                          >
                            <CheckCircle size={18} />
                            Approve
                          </button>
                          <button
                            onClick={() => handleApplicationStatus(app.id, 'rejected')}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                          >
                            <XCircle size={18} />
                            Reject
                          </button>
                        </div>
                      ) : (
                        <div
                          className={`flex items-center justify-center gap-2 py-3 rounded-lg ${
                            app.status === 'approved'
                              ? 'bg-green-50 text-green-700'
                              : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {app.status === 'approved' ? (
                            <>
                              <CheckCircle size={18} />
                              <span className="font-medium">Approved</span>
                            </>
                          ) : (
                            <>
                              <XCircle size={18} />
                              <span className="font-medium">Rejected</span>
                            </>
                          )}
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

      <CreateTopicModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />
    </Layout>
  );
};
