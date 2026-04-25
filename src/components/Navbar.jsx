import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Check, LayoutDashboard, CalendarDays, BarChart3, LogOut, User } from 'lucide-react';

export default function Navbar({ onLogout, userEmail }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="border-b border-slate-800 bg-[#0b0c10]/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="font-display font-bold text-xl tracking-tight text-white flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-fuchsia-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-fuchsia-500/20">
              <Check className="text-white w-5 h-5 stroke-[3]" />
            </div>
            Task<span className="text-slate-400 font-medium">Flow</span>
          </Link>
          <div className="hidden md:flex items-center gap-1">
            <Link 
              to="/" 
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${isActive('/') ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
            >
              <LayoutDashboard className="w-4 h-4" /> Tarefas
            </Link>
            <Link 
              to="/analysis" 
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${isActive('/analysis') ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
            >
              <BarChart3 className="w-4 h-4" /> Análises
            </Link>
            <Link 
              to="/calendar" 
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${isActive('/calendar') ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
            >
              <CalendarDays className="w-4 h-4" /> Calendário
            </Link>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full">
            <div className="w-5 h-5 rounded-full bg-fuchsia-500/20 flex items-center justify-center">
              <User className="w-3 h-3 text-fuchsia-400" />
            </div>
            <span className="text-xs text-slate-400 truncate max-w-[150px]">{userEmail}</span>
          </div>
          <button 
            onClick={onLogout}
            className="text-slate-400 hover:text-rose-400 flex items-center gap-2 text-sm font-medium transition-colors p-2 hover:bg-rose-500/10 rounded-lg"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  );
}
