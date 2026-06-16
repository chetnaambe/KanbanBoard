import React from 'react';
import { useDispatch } from 'react-redux';
import { updateTaskStatus, deleteTask } from '../features/kanbanSlice';
import { toast } from 'react-hot-toast'; 

const TaskCard = ({ task }) => {
  const dispatch = useDispatch();
  const moveTask = (newStatus) => {
    dispatch(updateTaskStatus({ id: task.id, newStatus }));
    toast.success(`Moved to ${newStatus}`, {
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      },
    });
  };
  const handleDelete = () => {
    dispatch(deleteTask(task.id));
    toast.error('Task deleted successfully.', {
      style: {
        borderRadius: '10px',
        background: '#fee2e2',
        color: '#991b1b',
      },
    });
  };

  return (
    <div 
      className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all border-l-4"
      style={{ borderLeftColor: task.color }}
    >
      <h4 className="font-bold text-gray-800 text-base mb-1 break-words">
        {task.title}
      </h4>
      <p className="text-sm text-gray-500 mb-4 break-words whitespace-pre-wrap">
        {task.description}
      </p>
      
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100">
        <div className="flex gap-1">
          {task.status !== 'To Do' && (
            <button 
              onClick={() => moveTask('To Do')} 
              className="text-xs bg-yellow-50 hover:bg-yellow-100 text-yellow-600 font-medium py-1 px-2 rounded transition-colors cursor-pointer"
            >
              To Do
            </button>
          )}
          {task.status !== 'In Progress' && (
            <button 
              onClick={() => moveTask('In Progress')} 
              className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 font-medium py-1 px-2 rounded transition-colors cursor-pointer"
            >
              In Progress
            </button>
          )}
          {task.status !== 'Done' && (
            <button 
              onClick={() => moveTask('Done')} 
              className="text-xs bg-green-50 hover:bg-green-100 text-green-600 font-medium py-1 px-2 rounded transition-colors cursor-pointer"
            >
              Done
            </button>
          )}
        </div>
        <button 
          onClick={handleDelete} 
          className="text-xs bg-red-50 hover:bg-red-100 text-red-600 font-medium py-1 px-2 rounded transition-colors cursor-pointer"
        >
          Delete
        </button>

      </div>
    </div>
  );
};

export default TaskCard;