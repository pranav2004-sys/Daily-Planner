import React, { useEffect, useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { format } from 'date-fns';

const API = process.env.REACT_APP_API || 'http://localhost:5000/api';

const typeColors = {
  work: '#2563EB',
  personal: '#10B981',
  study: '#8B5CF6',
  health: '#EF4444',
  general: '#6B7280'
};

export default function App(){
  const [date, setDate] = useState(new Date());
  const [tasks, setTasks] = useState([]);
  const dayStr = format(date, 'yyyy-MM-dd');

  useEffect(()=> {
    fetchTasks(dayStr);
  }, [date]);

  async function fetchTasks(day){
    try {
      const res = await fetch(`${API}/tasks?date=${day}`);
      const data = await res.json();
      setTasks(data);
    } catch (err){
      console.error(err);
    }
  }

  async function addTask(task){
    try {
      const res = await fetch(`${API}/tasks`, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(task)
      });
      const newTask = await res.json();
      setTasks(prev => [...prev, newTask].sort((a,b)=> a.startTime.localeCompare(b.startTime)));
    } catch (err){ console.error(err); }
  }

  async function updateTask(id, updates){
    try {
      const res = await fetch(`${API}/tasks/${id}`, {
        method:'PUT',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(updates)
      });
      const updated = await res.json();
      setTasks(prev => prev.map(t=> t._id === updated._id ? updated : t).sort((a,b)=> a.startTime.localeCompare(b.startTime)));
    } catch (err){ console.error(err); }
  }

  async function deleteTask(id){
    try {
      await fetch(`${API}/tasks/${id}`, { method:'DELETE' });
      setTasks(prev => prev.filter(t=> t._id !== id));
    } catch (err){ console.error(err); }
  }

  return (
    <div className="app">
      <div className="left">
        <Calendar onChange={setDate} value={date} />
        <div style={{marginTop:12}}>
          <TaskForm defaultDate={dayStr} onAdd={addTask} />
        </div>
      </div>
      <div className="right">
        <h2>Tasks for {dayStr}</h2>
        <TaskList tasks={tasks} onDelete={deleteTask} onUpdate={updateTask} typeColors={typeColors} />
      </div>
    </div>
  );
}
