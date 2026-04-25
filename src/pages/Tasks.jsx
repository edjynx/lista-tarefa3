import React, { useState } from 'react';
import { 
  Trash2, Calendar, Plus, Circle, CheckCircle2 
} from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const CATEGORIES = {
  TRABALHO: { label: 'TRABALHO', color: 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' },
  PESSOAL: { label: 'PESSOAL', color: 'bg-fuchsia-500/20 text-fuchsia-400 border border-fuchsia-500/30' },
  ESTUDO: { label: 'ESTUDO', color: 'bg-amber-500/20 text-amber-400 border border-amber-500/30' }
};

const PRIORITIES = {
  ALTA: { label: 'ALTA', color: 'bg-rose-500/20 text-rose-400 border border-rose-500/30' },
  MEDIA: { label: 'MÉDIA', color: 'bg-orange-500/20 text-orange-400 border border-orange-500/30' },
  BAIXA: { label: 'BAIXA', color: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' }
};

export default function Tasks({ tasks, onAddTask, onToggleTask, onDeleteTask }) {
  const [filter, setFilter] = useState('todas');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('TRABALHO');
  const [priority, setPriority] = useState('MEDIA');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTask({ title, category, priority, dueDate });
    setTitle('');
    setDueDate('');
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'pendentes') return !t.completed;
    if (filter === 'concluidas') return t.completed;
    return true;
  });

  return (
    <div className="max-w-3xl mx-auto w-full px-6 py-12">
      <div className="mb-10">
        <h2 className="font-display text-4xl font-bold text-white mb-2 tracking-tight">Bom dia!</h2>
        <p className="text-slate-400">Você tem <span className="text-fuchsia-400 font-semibold">{tasks.filter(t => !t.completed).length} tarefas pendentes</span> hoje.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-[#15161d] border border-slate-800 rounded-2xl p-6 mb-10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-500 to-indigo-500"></div>
        <div className="flex flex-col gap-4">
          <input 
            type="text" 
            placeholder="O que precisa ser feito?" 
            className="w-full bg-transparent border-none text-xl text-white placeholder:text-slate-600 focus:outline-none focus:ring-0 px-0"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800">
            <select 
              className="bg-slate-900 border border-slate-700 text-slate-300 text-sm rounded-lg px-3 py-2 outline-none focus:border-fuchsia-500 transition-colors"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="TRABALHO">Trabalho</option>
              <option value="PESSOAL">Pessoal</option>
              <option value="ESTUDO">Estudo</option>
            </select>

            <select 
              className="bg-slate-900 border border-slate-700 text-slate-300 text-sm rounded-lg px-3 py-2 outline-none focus:border-fuchsia-500 transition-colors"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="ALTA">Alta Prioridade</option>
              <option value="MEDIA">Média Prioridade</option>
              <option value="BAIXA">Baixa Prioridade</option>
            </select>

            <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-300 text-sm focus-within:border-fuchsia-500 transition-colors">
              <Calendar className="w-4 h-4 text-slate-500" />
              <input 
                type="date" 
                className="bg-transparent border-none outline-none text-slate-300 placeholder:text-slate-500 w-full"
                style={{ colorScheme: "dark" }}
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>

            <button 
              type="submit"
              className="ml-auto bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-medium rounded-lg px-6 py-2 flex items-center gap-2 transition-colors shadow-lg shadow-fuchsia-500/20"
            >
              <Plus className="w-4 h-4" /> Adicionar
            </button>
          </div>
        </div>
      </form>

      <div className="flex items-center gap-2 mb-6">
        {['todas', 'pendentes', 'concluidas'].map((f) => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all capitalize ${filter === f ? 'bg-slate-800 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
           <div className="text-center py-20 bg-[#15161d]/50 border border-slate-800 border-dashed rounded-2xl">
             <p className="text-slate-500">Nenhuma tarefa encontrada.</p>
           </div>
        ) : (
          filteredTasks.map(task => (
            <div 
              key={task.id} 
              className={`group flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 
                ${task.completed ? 'bg-[#15161d]/40 border-slate-800/50 opacity-50' : 'bg-[#15161d] border-slate-800 hover:border-slate-700 shadow-lg'}`}
            >
              <button 
                onClick={() => onToggleTask(task.id)}
                className="flex-shrink-0 text-slate-500 hover:text-fuchsia-400 transition-colors focus:outline-none"
              >
                {task.completed ? (
                  <CheckCircle2 className="w-6 h-6 text-fuchsia-500" />
                ) : (
                  <Circle className="w-6 h-6" />
                )}
              </button>
              
              <div className="flex-1 min-w-0">
                <h3 className={`text-lg font-medium truncate transition-all duration-300 ${task.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                  {task.title}
                </h3>
                
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <span className={`text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-sm ${CATEGORIES[task.category].color}`}>
                    {CATEGORIES[task.category].label}
                  </span>
                  <span className={`text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-sm ${PRIORITIES[task.priority].color}`}>
                    {PRIORITIES[task.priority].label}
                  </span>
                  
                  {task.dueDate && (
                    <span className="flex items-center gap-1 text-xs font-medium text-slate-500 ml-2">
                      <Calendar className="w-3.5 h-3.5" />
                      {format(parseISO(task.dueDate), "dd 'de' MMM", { locale: ptBR })}
                    </span>
                  )}
                </div>
              </div>

              <button 
                onClick={() => onDeleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-slate-600 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all focus:outline-none"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
