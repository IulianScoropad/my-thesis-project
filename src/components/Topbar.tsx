import React from 'react';
import { Users, LogOut, GraduationCap } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { mockUsers } from '../mockData';

interface TopbarProps {
  title: string;
}

export const Topbar: React.FC<TopbarProps> = ({ title }) => {
  const { currentUser, switchRole, logout } = useAuth();
  const navigate = useNavigate();

  const handleMyStudents = () => {
    navigate('/my-students');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const showMyStudentsButton = currentUser?.role === 'professor' || currentUser?.role === 'researcher';

  const handleLogoClick = () => {
    navigate('/dashboard');
  };

  return (
    <div className="h-16 bg-white border-b border-slate-200 fixed top-0 left-0 right-0 z-30 shadow-sm">
      <div className="h-full px-4 lg:px-8 flex items-center justify-between max-w-[1920px] mx-auto">
        <div className="flex items-center gap-6">
          <button
            onClick={handleLogoClick}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <GraduationCap size={32} className="text-blue-600" />
            <div>
              <h1 className="text-xl font-bold text-slate-800">MyThesis</h1>
              <p className="text-xs text-slate-500 hidden sm:block">Research Platform</p>
            </div>
          </button>
          <div className="hidden lg:block h-8 w-px bg-slate-200" />
          <h2 className="text-lg font-semibold text-slate-800 hidden sm:block">{title}</h2>
        </div>

        <div className="flex items-center gap-2 lg:gap-4">
          {showMyStudentsButton && (
            <button
              onClick={handleMyStudents}
              className="px-3 py-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
            >
              <Users size={18} />
              <span className="hidden sm:inline">My Students</span>
            </button>
          )}

          <div className="flex items-center gap-2">
            <label className="text-sm text-slate-600 font-medium hidden md:block">
              Viewing as:
            </label>
            <select
              value={currentUser?.id || ''}
              onChange={(e) => switchRole(e.target.value)}
              className="px-3 lg:px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs lg:text-sm text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer"
            >
              {mockUsers.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} ({user.role})
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleLogout}
            className="px-3 py-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};
