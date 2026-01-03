import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, AlertCircle, Copy, Check, GraduationCap } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const Landing: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const demoCredentials = [
    {
      role: 'Profesor',
      email: 'ion.popescu@univ.tms.ro',
      password: 'admin123',
      color: 'bg-blue-600'
    },
    {
      role: 'Cercetător',
      email: 'elena.dumitrache@research.tms.ro',
      password: 'research123',
      color: 'bg-green-600'
    },
    {
      role: 'Student',
      email: 'ioana.ionescu@student.tms.ro',
      password: 'student123',
      color: 'bg-orange-600'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const result = login(email, password);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error || 'Autentificare eșuată');
    }
  };

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const quickLogin = (email: string, password: string) => {
    setEmail(email);
    setPassword(password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-5xl w-full grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-10">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                <GraduationCap className="text-white" size={28} />
              </div>
              <h1 className="text-3xl font-bold text-slate-800">
                MyThesis
              </h1>
            </div>
            <p className="text-slate-600">
              Platformă modernă pentru colaborare în cercetare și teze de licență
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Adresă Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="exemplu@univ.tms.ro"
                required
                className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Parolă
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Introduceți parola"
                required
                className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                <AlertCircle size={20} />
                <span className="text-sm font-medium">{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <LogIn size={20} />
              Autentificare
            </button>
          </form>
        </div>

        <div className="space-y-4">
          <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-3">
              Credențiale Demo
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              Faceți clic pe orice set de credențiale pentru a completa automat formularul
            </p>

            <div className="space-y-3">
              {demoCredentials.map((cred, index) => (
                <button
                  key={index}
                  onClick={() => quickLogin(cred.email, cred.password)}
                  className="w-full bg-white rounded-lg p-4 hover:shadow-md transition-all text-left border-2 border-transparent hover:border-blue-300"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`${cred.color} w-10 h-10 rounded-lg flex items-center justify-center`}>
                      <span className="text-white font-bold text-sm">
                        {cred.role.charAt(0)}
                      </span>
                    </div>
                    <span className="font-bold text-slate-800">{cred.role}</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between bg-slate-50 rounded px-3 py-2">
                      <span className="text-xs font-mono text-slate-600">
                        {cred.email}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopy(cred.email, `email-${index}`);
                        }}
                        className="text-slate-400 hover:text-slate-600"
                      >
                        {copiedField === `email-${index}` ? (
                          <Check size={14} className="text-green-600" />
                        ) : (
                          <Copy size={14} />
                        )}
                      </button>
                    </div>
                    <div className="flex items-center justify-between bg-slate-50 rounded px-3 py-2">
                      <span className="text-xs font-mono text-slate-600">
                        {cred.password}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopy(cred.password, `pass-${index}`);
                        }}
                        className="text-slate-400 hover:text-slate-600"
                      >
                        {copiedField === `pass-${index}` ? (
                          <Check size={14} className="text-green-600" />
                        ) : (
                          <Copy size={14} />
                        )}
                      </button>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-100 rounded-xl p-4 text-center">
            <p className="text-xs text-slate-600">
              Utilizați comutatorul de rol din bara de sus pentru a schimba între persoane după autentificare
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
