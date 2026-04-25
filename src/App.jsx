import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Tasks from './pages/Tasks';
import Analysis from './pages/Analysis';
import CalendarPage from './pages/Calendar';
import Auth from './pages/Auth';
import { supabase } from './lib/supabase';

export default function App() {
  const [session, setSession] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar sessão atual
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchTasks();
      else setLoading(false);
    });

    // Ouvir mudanças na autenticação
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchTasks();
      else {
        setTasks([]);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      const mappedTasks = data.map(t => ({
        ...t,
        dueDate: t.due_date 
      }));
      setTasks(mappedTasks);
    } catch (error) {
      console.error('Erro ao buscar tarefas:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async ({ title, category, priority, dueDate }) => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .insert([{ 
          title, 
          category, 
          priority, 
          due_date: dueDate,
          completed: false,
          user_id: session.user.id
        }])
        .select();

      if (error) throw error;
      
      const newTask = { ...data[0], dueDate: data[0].due_date };
      setTasks([newTask, ...tasks]);
    } catch (error) {
      console.error('Erro ao adicionar tarefa:', error.message);
    }
  };

  const toggleTask = async (id) => {
    const task = tasks.find(t => t.id === id);
    try {
      const { error } = await supabase
        .from('tasks')
        .update({ completed: !task.completed })
        .eq('id', id);

      if (error) throw error;
      setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    } catch (error) {
      console.error('Erro ao atualizar tarefa:', error.message);
    }
  };

  const deleteTask = async (id) => {
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setTasks(tasks.filter(t => t.id !== id));
    } catch (error) {
      console.error('Erro ao deletar tarefa:', error.message);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (loading && !session) {
    return (
      <div className="min-h-screen bg-[#0b0c10] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-fuchsia-500"></div>
      </div>
    );
  }

  if (!session) {
    return <Auth />;
  }

  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans selection:bg-fuchsia-500/30">
        <Navbar onLogout={handleLogout} userEmail={session.user.email} />
        <main className="flex-1">
          <Routes>
            <Route 
              path="/" 
              element={
                <Tasks 
                  tasks={tasks} 
                  onAddTask={handleAddTask} 
                  onToggleTask={toggleTask} 
                  onDeleteTask={deleteTask} 
                />
              } 
            />
            <Route path="/analysis" element={<Analysis tasks={tasks} />} />
            <Route path="/calendar" element={<CalendarPage tasks={tasks} />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
