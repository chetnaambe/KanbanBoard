import { createSlice } from '@reduxjs/toolkit';
const loadTasksFromStorage = () => {
  const savedTasks = localStorage.getItem('kanban-tasks');
  return savedTasks ? JSON.parse(savedTasks) : [];
};

const initialState = {
  tasks: loadTasksFromStorage(),
};

const kanbanSlice = createSlice({
  name: 'kanban',
  initialState,
  reducers: {
      addTask: (state, action) => {
        state.tasks.push(action.payload);
          localStorage.setItem('kanban-tasks', JSON.stringify(state.tasks));
    },

    updateTaskStatus: (state, action) => {
       const { id, newStatus } = action.payload;
           const task = state.tasks.find(t => t.id === id);
             if (task) {
                 task.status = newStatus;
                    }
      localStorage.setItem('kanban-tasks', JSON.stringify(state.tasks));
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
      localStorage.setItem('kanban-tasks', JSON.stringify(state.tasks));
    }
  },
});

export const { addTask, updateTaskStatus, deleteTask } = kanbanSlice.actions;
export default kanbanSlice.reducer;