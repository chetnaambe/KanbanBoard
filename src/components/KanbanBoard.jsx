import React from 'react';
import { useSelector } from 'react-redux';
import TaskForm from './TaskForm';
import Column from './Column';

const KanbanBoard = () => {
  const tasks = useSelector((state) => state.kanban.tasks);
  const todoTasks = tasks.filter((task) => task.status === 'To Do');
  const inProgressTasks = tasks.filter((task) => task.status === 'In Progress');
  const doneTasks = tasks.filter((task) => task.status === 'Done');

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 text-center tracking-tight">
          Kanban Board
        </h1>
        <TaskForm />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start mt-10">
          <Column title="To Do" tasks={todoTasks} />
          <Column title="In Progress" tasks={inProgressTasks} />
          <Column title="Done" tasks={doneTasks} />
        </div>

      </div>
    </div>
  );
};

export default KanbanBoard;