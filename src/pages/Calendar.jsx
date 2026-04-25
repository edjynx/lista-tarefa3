import React from 'react';
import { 
  format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, 
  eachDayOfInterval, isSameMonth, isSameDay, parseISO 
} from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function CalendarPage({ tasks }) {
  const [currentDate, setCurrentDate] = React.useState(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { locale: ptBR });
  const endDate = endOfWeek(monthEnd, { locale: ptBR });

  const calendarDays = eachDayOfInterval({
    start: startDate,
    end: endDate
  });

  const getTasksForDay = (day) => {
    return tasks.filter(task => task.dueDate && isSameDay(parseISO(task.dueDate), day));
  };

  return (
    <div className="max-w-5xl mx-auto w-full px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-display text-4xl font-bold text-white tracking-tight">Calendário</h2>
        <div className="flex items-center gap-4 bg-[#15161d] border border-slate-800 p-2 rounded-xl">
          <button 
            onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))}
            className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors"
          >
            ←
          </button>
          <span className="text-white font-medium min-w-[120px] text-center capitalize">
            {format(currentDate, 'MMMM yyyy', { locale: ptBR })}
          </span>
          <button 
            onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))}
            className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors"
          >
            →
          </button>
        </div>
      </div>

      <div className="bg-[#15161d] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="grid grid-cols-7 border-b border-slate-800 bg-slate-900/50">
          {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
            <div key={day} className="py-4 text-center text-xs font-bold text-slate-500 uppercase tracking-widest">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7">
          {calendarDays.map((day, idx) => {
            const dayTasks = getTasksForDay(day);
            const isToday = isSameDay(day, new Date());
            const isCurrentMonth = isSameMonth(day, monthStart);

            return (
              <div 
                key={idx} 
                className={`min-h-[120px] p-2 border-r border-b border-slate-800 transition-colors hover:bg-white/[0.02] ${!isCurrentMonth ? 'opacity-20' : ''}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-sm font-medium ${isToday ? 'w-7 h-7 bg-fuchsia-600 text-white rounded-full flex items-center justify-center' : 'text-slate-400'}`}>
                    {format(day, 'd')}
                  </span>
                </div>
                <div className="space-y-1">
                  {dayTasks.map(task => (
                    <div 
                      key={task.id} 
                      className={`text-[10px] p-1 rounded border truncate ${task.completed ? 'opacity-50 line-through bg-slate-800/50 border-slate-700 text-slate-500' : 'bg-fuchsia-500/10 border-fuchsia-500/30 text-fuchsia-400'}`}
                      title={task.title}
                    >
                      {task.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
