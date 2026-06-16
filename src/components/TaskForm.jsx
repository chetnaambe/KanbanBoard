import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../features/kanbanSlice';
import toast from 'react-hot-toast';

const TaskForm = () => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [color, setColor] = useState('#3b82f6');
  const [status, setStatus] = useState('To Do'); 
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask = {
      id: Date.now().toString(),
      title,
      description: desc,
      status,
      color,
    };

    dispatch(addTask(newTask));
     toast.success('Task added successfully!', {
        style: {
          borderRadius: '10px',
        background: '#333',
        color: '#fff',
        }
      });

    setTitle('');
    setDesc('');
    setStatus('To Do');
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 max-w-xl mx-auto mb-6 mt-16 space-y-4"
    >
      <h3 className="text-lg font-bold text-gray-800">Create New Task</h3>
      <div>
        <input 
          type="text" 
          placeholder="Task Title" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          required 
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
        />
      </div>
      <div>
        <textarea 
          placeholder="Description" 
          value={desc} 
          onChange={(e) => setDesc(e.target.value)} 
          rows="2"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all resize-none"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-600">Status:</label>
            <select 
              value={status} 
              onChange={(e) => setStatus(e.target.value)} 
              className="bg-gray-50 border border-gray-300 rounded-lg text-sm p-1.5 focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-600">Label:</label>
            <input 
              type="color" 
              value={color} 
              onChange={(e) => setColor(e.target.value)} 
              className="w-8 h-8 rounded-md cursor-pointer border border-gray-200 p-0 bg-transparent" 
            />
          </div>
        </div>
        <button 
          type="submit" 
          className="bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 px-4 rounded-lg text-sm shadow-sm hover:shadow transition-all duration-150"
        >
          Add Task
        </button>

      </div>
    </form>
  );
};

export default TaskForm;
