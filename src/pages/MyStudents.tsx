import React from 'react';
import { Layout } from '../components/Layout';
import { Users, Mail, BookOpen, ArrowLeft } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { useNavigate } from 'react-router-dom';
import { mockUsers, additionalStudents } from '../mockData';

export const MyStudents: React.FC = () => {
  const { currentUser } = useAuth();
  const { topics, applications } = useData();
  const navigate = useNavigate();

  const myTopics = topics.filter(topic => topic.supervisorId === currentUser?.id);
  const myTopicIds = new Set(myTopics.map(t => t.id));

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
    return student?.email || 'N/A';
  };

  const getTopicTitle = (topicId: string) => {
    return topics.find(t => t.id === topicId)?.title || 'Unknown Topic';
  };

  return (
    <Layout title="My Students">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => navigate('/dashboard')}
          className="mb-6 flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors font-medium"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-8 p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="text-blue-600" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">My Students</h2>
              <p className="text-slate-600">
                Students who have been accepted to your thesis topics
              </p>
            </div>
          </div>
        </div>

        {acceptedApplications.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12">
            <div className="text-center">
              <Users className="mx-auto text-slate-300 mb-4" size={64} />
              <h3 className="text-xl font-semibold text-slate-800 mb-2">
                No Students Yet
              </h3>
              <p className="text-slate-600">
                Students will appear here once you approve their applications
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-6">
            {acceptedApplications.map((app) => (
              <div
                key={app.id}
                className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                    {getStudentName(app.studentId).charAt(0)}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-slate-800 mb-1">
                          {getStudentName(app.studentId)}
                        </h3>
                        <div className="flex items-center gap-2 text-slate-600 mb-2">
                          <Mail size={16} />
                          <span className="text-sm">{getStudentEmail(app.studentId)}</span>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
                        Active
                      </span>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-4 mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <BookOpen size={18} className="text-blue-600" />
                        <span className="font-semibold text-slate-800">
                          Assigned Topic
                        </span>
                      </div>
                      <p className="text-slate-700">{getTopicTitle(app.topicId)}</p>
                    </div>

                    <div className="border-t border-slate-200 pt-4">
                      <p className="text-sm font-semibold text-slate-700 mb-2">
                        Application Motivation
                      </p>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {app.motivation}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                      <span>Accepted on {new Date(app.appliedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};
