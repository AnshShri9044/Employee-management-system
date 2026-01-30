import React, { useState } from 'react';
import '../../index.css';


const Login = ( {handleLogin}) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const submitHandler = (e) => {
        e.preventDefault();
        handleLogin(email, password);
        setEmail("")
        setPassword("")
    };

    return (
        <div className='flex h-screen w-screen items-center justify-center'>
            <div className='border-2 border-blue-600 p-20'>
                <form onSubmit={submitHandler} className='flex flex-col items-center justify-center'>
                    <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className='text-white placeholder:text-gray-400 text-xl py-3 px-5 outline-none bg-transparent border-2 border-emerald-600 rounded-full m-5'
                        type="email"
                        placeholder='Enter your email'
                        name="email"
                        autocomplete="email"
                        required
                    />
                    <input
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className='text-white placeholder:text-gray-400 text-xl py-3 px-5 outline-none bg-transparent border-2 border-emerald-600 rounded-full m-5'
                        type="password"
                        placeholder='Enter your password'
                        name="password"
                        autocomplete="current-password"
                        required
                    />
                    <button
                        type="submit"
                        className='text-white text-xl py-3 px-5 outline-none border-2 bg-emerald-600 rounded-full'
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
