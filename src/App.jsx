
import React from 'react';
import { Toaster } from 'react-hot-toast';
import KanbanBoard from './components/KanbanBoard'; // <-- YAHAN IMPORT KIYA

function App() {
  return (
    <>
    
      <Toaster 
        position="top-right" 
        reverseOrder={false} 
        toastOptions={{
          duration: 2000, 
        }}
      />
      <KanbanBoard />
    </>
  );
}

export default App;