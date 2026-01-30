import React from 'react'

function Header({ handleLogout, name = "User" }) {
  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl font-semibold'> Hi <br/><span className='text-3xl  font-semibold'> {name}</span></h1>
     <button
                        type="submit"
                        onClick={handleLogout}
                        className='text-white placeholder:text-white text-xl py-3 px-5 outline-none border-2 rounded-full bg-red-700'
                    >
                        Logout
                    </button>
    </div>
  )
}

export default Header
