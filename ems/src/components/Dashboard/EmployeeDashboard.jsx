import React from 'react'
import Header from '../Others/Header'
import TaskNumbers from '../Others/TaskNumbers'
import TaskList from '../../TaskList/TaskList'

function EmployeeDashboard({data, handleLogout}) {
  if (!data) {
    return null;
  }

  return (
    <div className='p-10 bg-[#1C1C1C] h-screen  overflow-y-scroll'>
      <Header handleLogout={handleLogout} name={data.name} />
      <TaskNumbers data={data} />
      <TaskList data={data} />
    </div>
  )
}

export default EmployeeDashboard
