
import React from 'react';
import TaskCard  from './TaskCard';

const Column = ({ title, tasks }) => {
  return (
    <div className="bg-gray-100 p-4 rounded-xl shadow-sm h-[500px]  flex flex-col w-full min-w-[250px] flex-1">
      <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-200">
        <h3 className=" text-lg font-bold text-gray-700">{title}</h3>
        <span className="bg-gray-200 text-gray-700 text-xs font-semibold px-2.5 py-0.5 rounded-full">
          {tasks.length}
        </span>
      </div>
      <div className="space-y-3 flex-1 overflow-y-auto no-scrollbar">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
        {tasks.length === 0 && (
          <p className="text-sm text-gray-400 text-center italic mt-4">
            No tasks available
          </p>
        )}
      </div>
      
    </div>
  );
};

export default Column;
