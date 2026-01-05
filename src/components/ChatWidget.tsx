import React, { useState, useEffect, useRef } from 'react';
import { Send, Calendar, X, MessageCircle, FileText, Paperclip, CheckCircle, Video } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { Project, Message } from '../types';

interface ChatWidgetProps {
  project: Project;
  onClose: () => void;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({ project, onClose }) => {
  const { currentUser } = useAuth();
  const { addMessage, addMeeting, markMessageAsRead } = useData();
  const [activeTab, setActiveTab] = useState<'chat' | 'files' | 'meetings'>('chat');
  const [newMessage, setNewMessage] = useState('');
  const [meetingDate, setMeetingDate] = useState('');
  const [meetingTitle, setMeetingTitle] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll la ultimul mesaj
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [project.messages, activeTab]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !currentUser) return;

    const msg: Message = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      content: newMessage,
      sentAt: new Date().toISOString(),
      read: false
    };

    addMessage(project.id, msg);
    setNewMessage('');
  };

  const handleScheduleMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (!meetingTitle || !meetingDate || !currentUser) return;

    const meeting = {
      id: `meet-${Date.now()}`,
      title: meetingTitle,
      scheduledAt: meetingDate,
      duration: 60,
      scheduledBy: currentUser.id,
      location: 'Online (Google Meet)'
    };

    addMeeting(project.id, meeting);
    setMeetingTitle('');
    setMeetingDate('');
    
    // Trimite și un mesaj automat în chat
    addMessage(project.id, {
      id: `msg-sys-${Date.now()}`,
      senderId: currentUser.id,
      content: `📅 A programat o întâlnire: ${meetingTitle} pe ${new Date(meetingDate).toLocaleString()}`,
      sentAt: new Date().toISOString(),
      read: false
    });
  };

  return (
    <div className="fixed bottom-4 right-4 w-96 h-[600px] bg-white/90 backdrop-blur-xl border border-white/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 animate-in slide-in-from-bottom-10 fade-in duration-300">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 flex justify-between items-center text-white">
        <div>
          <h3 className="font-bold flex items-center gap-2">
            <MessageCircle size={20} /> Workspace
          </h3>
          <p className="text-xs opacity-80 truncate max-w-[250px]">{project.title}</p>
        </div>
        <button onClick={onClose} className="hover:bg-white/20 p-1 rounded transition-colors">
          <X size={20} />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 bg-white/50">
        <button onClick={() => setActiveTab('chat')} className={`flex-1 p-3 text-sm font-semibold flex justify-center gap-2 ${activeTab === 'chat' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500'}`}>
          <MessageCircle size={16} /> Chat
        </button>
        <button onClick={() => setActiveTab('files')} className={`flex-1 p-3 text-sm font-semibold flex justify-center gap-2 ${activeTab === 'files' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500'}`}>
          <FileText size={16} /> Fișiere
        </button>
        <button onClick={() => setActiveTab('meetings')} className={`flex-1 p-3 text-sm font-semibold flex justify-center gap-2 ${activeTab === 'meetings' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500'}`}>
          <Video size={16} /> Meet
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 bg-slate-50/50" ref={scrollRef}>
        
        {/* TAB: CHAT */}
        {activeTab === 'chat' && (
          <div className="space-y-4">
            {project.messages.length === 0 ? (
              <p className="text-center text-slate-400 text-sm mt-10">Începe conversația...</p>
            ) : (
              project.messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.senderId === currentUser?.id ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-xl shadow-sm text-sm ${
                    msg.senderId === currentUser?.id 
                      ? 'bg-blue-600 text-white rounded-br-none' 
                      : 'bg-white text-slate-800 rounded-bl-none border border-slate-200'
                  }`}>
                    <p>{msg.content}</p>
                    <p className={`text-[10px] mt-1 text-right ${msg.senderId === currentUser?.id ? 'text-blue-200' : 'text-slate-400'}`}>
                      {new Date(msg.sentAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB: FILES (Evaluare) */}
        {activeTab === 'files' && (
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Istoric Versiuni</h4>
            {project.files.map(file => (
              <div key={file.id} className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <FileText size={16} className="text-blue-600" />
                    <span className="font-medium text-sm truncate max-w-[150px]">{file.name}</span>
                  </div>
                  <span className="text-xs text-slate-400">{new Date(file.uploadedAt).toLocaleDateString()}</span>
                </div>
                
                {/* Raport Similaritate Automat */}
                {file.similarityReport && (
                  <div className="flex items-center gap-2 mt-2 bg-slate-50 p-2 rounded text-xs">
                    <span className="font-semibold text-slate-600">Similaritate:</span>
                    <span className={`px-2 py-0.5 rounded-full font-bold ${
                      parseInt(file.similarityReport) < 10 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {file.similarityReport}
                    </span>
                  </div>
                )}

                {/* Feedback Profesor */}
                {file.feedback ? (
                   <div className="mt-2 text-xs bg-yellow-50 text-yellow-800 p-2 rounded border border-yellow-100">
                     <strong>Feedback:</strong> {file.feedback}
                   </div>
                ) : (
                  currentUser?.role === 'professor' && (
                    <div className="mt-2">
                      <input type="text" placeholder="Scrie feedback rapid..." className="w-full text-xs p-1 border rounded" />
                    </div>
                  )
                )}
              </div>
            ))}
          </div>
        )}

        {/* TAB: MEETINGS */}
        {activeTab === 'meetings' && (
          <div className="space-y-4">
            {/* Formular Programare (Doar pentru Profesor) */}
            {currentUser?.role === 'professor' && (
              <form onSubmit={handleScheduleMeeting} className="bg-white p-3 rounded-lg border border-slate-200 mb-4">
                <h4 className="text-sm font-bold mb-2">Programează Ședință</h4>
                <input 
                  type="text" placeholder="Titlu (ex: Feedback Cap 1)" 
                  value={meetingTitle} onChange={e => setMeetingTitle(e.target.value)}
                  className="w-full text-sm p-2 border rounded mb-2"
                />
                <input 
                  type="datetime-local" 
                  value={meetingDate} onChange={e => setMeetingDate(e.target.value)}
                  className="w-full text-sm p-2 border rounded mb-2"
                />
                <button type="submit" className="w-full btn-grad py-2 text-xs text-white rounded">Programează</button>
              </form>
            )}

            <h4 className="text-xs font-bold text-slate-500 uppercase">Următoarele Întâlniri</h4>
            {project.meetings.map(meet => (
              <div key={meet.id} className="flex items-center gap-3 bg-white p-3 rounded-lg border border-slate-200">
                <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="font-semibold text-sm">{meet.title}</p>
                  <p className="text-xs text-slate-500">{new Date(meet.scheduledAt).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Input Chat Area */}
      {activeTab === 'chat' && (
        <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-slate-200">
          <div className="flex gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Scrie un mesaj..."
              className="flex-1 p-2 bg-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button type="submit" className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <Send size={18} />
            </button>
          </div>
        </form>
      )}
    </div>
  );
};