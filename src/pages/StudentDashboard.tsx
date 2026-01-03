import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Search, Filter, FileText, Users, X, Clock, CheckCircle, XCircle } from 'lucide-react';
import { mockUsers } from '../mockData';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { Topic, TopicType } from '../types';

export const StudentDashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const { topics, applications, addApplication, getTopicSlotInfo } = useData();
  const [filter, setFilter] = useState<'all' | TopicType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [motivation, setMotivation] = useState('');

  const filteredTopics = topics.filter(topic => {
    const matchesFilter = filter === 'all' || topic.type === filter;
    const matchesSearch =
      searchQuery === '' ||
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const slotInfo = getTopicSlotInfo(topic.id);
    const isNotFull = !slotInfo.isFull;

    return matchesFilter && matchesSearch && isNotFull;
  });

  const myApplications = applications.filter(app => app.studentId === currentUser?.id);
  const appliedTopicIds = new Set(myApplications.map(app => app.topicId));

  const handleApplyClick = (topic: Topic) => {
    const slotInfo = getTopicSlotInfo(topic.id);
    if (slotInfo.isFull) {
      return;
    }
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
      status: 'pending' as const,
      appliedAt: new Date().toISOString()
    };

    addApplication(newApplication);
    setShowModal(false);
    setMotivation('');
    setSelectedTopic(null);
  };

  const getSupervisorName = (supervisorId: string) => {
    return mockUsers.find(u => u.id === supervisorId)?.name || 'Unknown';
  };

  const getApplicationStatus = (topicId: string) => {
    return myApplications.find(app => app.topicId === topicId);
  };

  return (
    <Layout title="Browse Opportunities">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Available Topics</p>
                <p className="text-3xl font-bold text-slate-800 mt-2">
                  {topics.length}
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
                <p className="text-slate-600 text-sm font-medium">My Applications</p>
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
                  {myApplications.filter(app => app.status === 'pending').length}
                </p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <Clock className="text-amber-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-8">
          <div className="p-6 border-b border-slate-200">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search topics, tags, or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                    filter === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Filter size={20} className="inline mr-2" />
                  All
                </button>
                <button
                  onClick={() => setFilter('thesis')}
                  className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                    filter === 'thesis'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Thesis
                </button>
                <button
                  onClick={() => setFilter('research')}
                  className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                    filter === 'research'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Research
                </button>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="grid gap-6">
              {filteredTopics.map((topic) => {
                const application = getApplicationStatus(topic.id);
                return (
                  <div
                    key={topic.id}
                    className="p-6 border border-slate-200 rounded-xl hover:border-blue-300 transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-semibold text-slate-800">
                            {topic.title}
                          </h3>
                          <span
                            className={`px-3 py-1 text-xs font-medium rounded-full ${
                              topic.type === 'research'
                                ? 'bg-indigo-100 text-indigo-700'
                                : 'bg-blue-100 text-blue-700'
                            }`}
                          >
                            {topic.type === 'research' ? 'Research Lab' : 'Thesis'}
                          </span>
                        </div>
                        <p className="text-slate-600 mb-4">{topic.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {topic.tags.map((tag, index) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-500">
                          <span>
                            Supervisor: <span className="font-medium">{getSupervisorName(topic.supervisorId)}</span>
                          </span>
                          <span>•</span>
                          <span>
                            Slots: <span className="font-medium">{topic.availableSlots}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {application ? (
                      <div
                        className={`flex items-center justify-center gap-2 py-3 rounded-lg font-medium ${
                          application.status === 'pending'
                            ? 'bg-amber-50 text-amber-700'
                            : application.status === 'approved'
                            ? 'bg-green-50 text-green-700'
                            : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {application.status === 'pending' && (
                          <>
                            <Clock size={18} />
                            <span>Application Pending</span>
                          </>
                        )}
                        {application.status === 'approved' && (
                          <>
                            <CheckCircle size={18} />
                            <span>Application Approved</span>
                          </>
                        )}
                        {application.status === 'rejected' && (
                          <>
                            <XCircle size={18} />
                            <span>Application Rejected</span>
                          </>
                        )}
                      </div>
                    ) : (
                      <button
                        onClick={() => handleApplyClick(topic)}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                      >
                        Apply Now
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {showModal && selectedTopic && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-slate-800">Apply for Topic</h3>
              <button
                onClick={() => {
                  setShowModal(false);
                  setMotivation('');
                }}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-slate-800 mb-2">
                  {selectedTopic.title}
                </h4>
                <p className="text-slate-600">{selectedTopic.description}</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-2">
                  Motivation Letter
                </label>
                <textarea
                  value={motivation}
                  onChange={(e) => setMotivation(e.target.value)}
                  placeholder="Explain why you're interested in this topic and what makes you a good candidate..."
                  rows={6}
                  className="w-full p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
                <p className="text-sm text-slate-500 mt-2">
                  Minimum 50 characters required
                </p>
              </div>
            </div>

            <div className="p-6 border-t border-slate-200 flex gap-3">
              <button
                onClick={() => {
                  setShowModal(false);
                  setMotivation('');
                }}
                className="flex-1 px-6 py-3 border border-slate-200 text-slate-600 rounded-lg font-medium hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitApplication}
                disabled={motivation.trim().length < 50}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed"
              >
                Submit Application
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};
