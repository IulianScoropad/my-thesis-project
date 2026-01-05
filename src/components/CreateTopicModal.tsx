import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { Topic } from '../types';

interface CreateTopicModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateTopicModal: React.FC<CreateTopicModalProps> = ({ isOpen, onClose }) => {
  const { currentUser } = useAuth();
  const { addTopic } = useData();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [objectives, setObjectives] = useState('');
  const [resources, setResources] = useState('');
  const [skills, setSkills] = useState('');
  const [deadline, setDeadline] = useState('');
  
  const [type, setType] = useState<Topic['type']>('thesis');
  const [level, setLevel] = useState<Topic['level']>('bachelor');
  const [visibility, setVisibility] = useState<'public' | 'private'>('public');
  const [availableSlots, setAvailableSlots] = useState(1);
  const [tags, setTags] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser) return;

    const newTopic: Topic = {
      id: `topic-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
  objectives: objectives.trim(),
      requiredResources: resources.trim(),
      requiredSkills: skills.split(',').map(s => s.trim()).filter(s => s.length > 0),
      deadline: deadline || undefined,
      type,
      level,
      supervisorId: currentUser.id,
      visibility,
      tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0),
      maxStudents: availableSlots,
      createdAt: new Date().toISOString()
    };

    addTopic(newTopic);
    resetForm();
    onClose();
  };

  const resetForm = () => {
  setTitle(''); setDescription(''); setObjectives(''); setResources('');
    setSkills(''); setDeadline(''); setType('thesis'); setLevel('bachelor');
    setVisibility('public'); setAvailableSlots(1); setTags('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
          <h3 className="text-2xl font-bold text-slate-800">Creează Temă Nouă</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-800 mb-2">Titlu Temă</label>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500" placeholder="Ex: Analiza Datelor..." />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-800 mb-2">Descriere</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} required rows={3}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500" />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-800 mb-2">Obiective (Scenariul Profesor)</label>
              <textarea value={objectives} onChange={(e) => setObjectives(e.target.value)} rows={2}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500" placeholder="Ex: 1. Studiul bibliografic..." />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">Tip</label>
              <select value={type} onChange={(e) => setType(e.target.value as Topic['type'])}
                className="w-full p-3 border border-slate-200 rounded-lg">
                <option value="thesis">Lucrare Licență/Disertație</option>
                <option value="research">Proiect Cercetare</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">Nivel Studii</label>
              <select value={level} onChange={(e) => setLevel(e.target.value as Topic['level'])}
                className="w-full p-3 border border-slate-200 rounded-lg">
                <option value="bachelor">Licență</option>
                <option value="master">Master</option>
                <option value="phd">Doctorat</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">Nr. Locuri</label>
              <input type="number" min="1" max="10" value={availableSlots} onChange={(e) => setAvailableSlots(parseInt(e.target.value))}
                className="w-full p-3 border border-slate-200 rounded-lg" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">Vizibilitate</label>
              <select value={visibility} onChange={(e) => setVisibility(e.target.value as any)}
                className="w-full p-3 border border-slate-200 rounded-lg">
                <option value="public">Public</option>
                <option value="private">Privat</option>
              </select>
            </div>

             <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">Termen Limită</label>
              <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)}
                className="w-full p-3 border border-slate-200 rounded-lg" />
            </div>

             <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">Competențe (csv)</label>
              <input type="text" value={skills} onChange={(e) => setSkills(e.target.value)}
                className="w-full p-3 border border-slate-200 rounded-lg" placeholder="Java, React, ML" />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-800 mb-2">Tags</label>
              <input type="text" value={tags} onChange={(e) => setTags(e.target.value)}
                className="w-full p-3 border border-slate-200 rounded-lg" placeholder="AI, Web, Security" />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 px-6 py-3 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50">Anulează</button>
            <button type="submit" className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Publică Tema</button>
          </div>
        </form>
      </div>
    </div>
  );
};