import React from 'react'

const CreatTask = () => {
  return (
    <div>
       <div className='mt-8 flex justify-center'>
        <form className='w-full max-w-4xl bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg'>
          <h2 className='text-2xl font-bold text-gray-800 dark:text-white mb-6'>Create a New Task</h2>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {/* Column 1 */}
            <div className='flex flex-col gap-6'>
              <div>
                <label htmlFor='taskName' className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>
                  Task Name
                </label>
                <input
                  type='text'
                  id='taskName'
                  placeholder='e.g., Deploy the new feature'
                  className='w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-200 focus:ring-blue-500 focus:border-blue-500'
                />
              </div>
              <div>
                <label htmlFor='taskDate' className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>
                  Due Date
                </label>
                <input
                  type='date'
                  id='taskDate'
                  className='w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-200 focus:ring-blue-500 focus:border-blue-500'
                />
              </div>
              <div>
                <label htmlFor='assignTo' className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>
                  Assign To
                </label>
                <input
                  type='text'
                  id='assignTo'
                  placeholder='e.g., John Doe'
                  className='w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-200 focus:ring-blue-500 focus:border-blue-500'
                />
              </div>
               <div>
                <label htmlFor='taskType' className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>
                  Task Type
                </label>
                <input
                  type='text'
                  id='taskType'
                  placeholder='e.g., Design, Development'
                  className='w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-200 focus:ring-blue-500 focus:border-blue-500'
                />
              </div>
            </div>

            {/* Column 2 */}
            <div className='flex flex-col gap-2'>
              <label htmlFor='taskDescription' className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>
                Task Description
              </label>
              <textarea
                id='taskDescription'
                rows='10'
                placeholder='Provide a detailed description of the task...'
                className='w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-200 focus:ring-blue-500 focus:border-blue-500'
              ></textarea>
            </div>
          </div>

          {/* Submit Button */}
          <div className='mt-8 flex justify-end'>
            <button
              type='submit'
              className='bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg text-white font-semibold transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
            >
              Add Task
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreatTask
