import React from 'react'

const TaskList = ({data}) => {
  return (
    <div id='TaskList' className=' flex items-center  overflow-x-auto justify-start gap-5 h-[50%] w-full rounded-3xl  flex-nowrap py-5 mt-10'>
      <div className=' flex-shrink-0 h-full w-[300px] rounded-xl bg-yellow-400 text-sm'>
        <div className=' p-5 flex flex-col gap-5 items-center'>
            <h3 className=' bg-red-400'> {data.taskNumbers}</h3>
          <h2 className='text-base'>{  data.tasks[0].taskDate}</h2>
            <h1 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h1>
            <p className='text-sm'> =======================
1. Use ONLY CLOSED candles for training and inference
2. Prediction must always be for the NEXT candle (future)
3. Never repaint signals
4. If data is missing, noisy, or uncertain → default to WAIT
5. System must never crash or show ERROR to user
 </p>
            
        </div>
      </div>
      <div className=' flex-shrink-0 h-full w-[300px] rounded-xl bg-red-400 text-sm'>
        <div className=' p-5 flex flex-col gap-5 items-center'>
            <h3 className=' bg-red-400'> Task 1 </h3>
            <h2 className='text-base'>24 feb 2024</h2>
            <h1 className='mt-5 text-2xl font-semibold'>make what do you want</h1>
            <p className='text-sm'> =======================
1. Use ONLY CLOSED candles for training and inference
2. Prediction must always be for the NEXT candle (future)
3. Never repaint signals
4. If data is missing, noisy, or uncertain → default to WAIT
5. System must never crash or show ERROR to user
 </p>
            
        </div>
      </div>
      <div className=' flex-shrink-0 h-full w-[300px] rounded-xl bg-blue-400 text-sm'>
        <div className=' p-5 flex flex-col gap-5 items-center'>
            <h3 className=' bg-red-400'> Task 1 </h3>
            <h2 className='text-base'>24 feb 2024</h2>
            <h1 className='mt-5 text-2xl font-semibold'>make what do you want</h1>
            <p className='text-sm'> =======================
1. Use ONLY CLOSED candles for training and inference
2. Prediction must always be for the NEXT candle (future)
3. Never repaint signals
4. If data is missing, noisy, or uncertain → default to WAIT
5. System must never crash or show ERROR to user
 </p>
            
        </div>
      </div>
      <div className=' flex-shrink-0 h-full w-[300px] rounded-xl bg-green-400 text-sm'>
        <div className=' p-5 flex flex-col gap-5 items-center'>
            <h3 className=' bg-red-400'> Task 1 </h3>
            <h2 className='text-base'>24 feb 2024</h2>
            <h1 className='mt-5 text-2xl font-semibold'>make what do you want</h1>
            <p className='text-sm'> =======================
1. Use ONLY CLOSED candles for training and inference
2. Prediction must always be for the NEXT candle (future)
3. Never repaint signals
4. If data is missing, noisy, or uncertain → default to WAIT
5. System must never crash or show ERROR to user
 </p>
            
        </div>
      </div>
      <div className=' flex-shrink-0 h-full w-[300px] rounded-xl bg-purple-400 text-sm'>
        <div className=' p-5 flex flex-col gap-5 items-center'>
            <h3 className=' bg-red-400'> Task 1 </h3>
            <h2 className='text-base'>24 feb 2024</h2>
            <h1 className='mt-5 text-2xl font-semibold'>make what do you want</h1>
            <p className='text-sm'> =======================
1. Use ONLY CLOSED candles for training and inference
2. Prediction must always be for the NEXT candle (future)
3. Never repaint signals
4. If data is missing, noisy, or uncertain → default to WAIT
5. System must never crash or show ERROR to user
 </p>
            
        </div>
      </div>
        
    </div>
  )
}

export default TaskList
