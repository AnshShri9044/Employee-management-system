import React from 'react';
import Headers from '../Others/Header';
import TaskNumbers from '../Others/TaskNumbers';
import CreateTask from '../Others/CreateTask';
import TaskList from '../../TaskList/TaskList';
import AllTask from '../Others/AllTask';

const AdminDashboard = ({ handleLogout }) => {
  return (
    <div className='min-h-screen w-full bg-gray-100 dark:bg-gray-900 p-4 sm:p-6 lg:p-10'>
        <div className='py-2 px-4 '>
            <Headers handleLogout={handleLogout} name="Admin" />

      <CreateTask /> 
      <AllTask/>
        
        </div>
      
    </div>
  );
};

export default AdminDashboard;
