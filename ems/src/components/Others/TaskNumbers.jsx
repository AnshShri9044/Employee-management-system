import React from 'react'

const TaskNumbers = ({data}) => {
  return (
    <div className='flex mt-10 justify-between gap-5 screen'>
      <div className=' w-[45%] py-6 px-10 rounded-xl bg-red-500'> 
        <h1 className='text-white text-3xl font-bold text-center mt-20'> {data.taskNumbers.active} </h1>
        <h2 className='text-white text-xl font-semibold text-center mt-5'> Active Tasks </h2>
      </div>
       <div className=' w-[45%] py-6 px-10 rounded-xl bg-blue-500'> 
        <h1 className='text-white text-3xl font-bold text-center mt-20'> {data.taskNumbers.newTask} </h1>
        <h2 className='text-white text-xl font-semibold text-center mt-5'> New Tasks </h2>
      </div>
       <div className=' w-[45%] py-6 px-10 rounded-xl bg-green-500'> 
        <h1 className='text-white text-3xl font-bold text-center mt-20'> {data.taskNumbers.completed} </h1>
        <h2 className='text-white text-xl font-semibold text-center mt-5'> Completed Tasks </h2>
      </div>
       <div className=' w-[45%] py-6 px-10 rounded-xl bg-yellow-500'> 
        <h1 className='text-white text-3xl font-bold text-center mt-20'> {data.taskNumbers.active + data.taskNumbers.newTask + data.taskNumbers.completed}      </h1>
        <h2 className='text-white text-xl font-semibold text-center mt-5'> Total Tasks </h2>
      </div>
    </div>
  )
}

export default TaskNumbers
