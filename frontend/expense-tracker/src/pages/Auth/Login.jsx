import React from 'react'
import AuthLayout from '../../components/layouts/AuthLayout'
import Input from '../../components/inputs/input';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';

const Login = () => {

  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [error, seterror] = useState("");

  const navigate = useNavigate();

  // handle login related logic

  const handleLogin = async (e) => { }

  const googleHandleSuccess = async (credentialResponse) => {

    const tokenId = credentialResponse.credential;

    console.log("tokenId: ", tokenId);

  }

  const googleHandleError = async () => {

    console.log("Google login failed!");

  }
  return (
    <AuthLayout>
      <div className='lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center'>
        <h3 className='text-xl font-semibold text-black'>Welcome Back</h3>
        <p className='text-xs text-slate-700 mt-[5px] mb-6'>
          Please enter your login details to log in
        </p>

        <form onSubmit={handleLogin}>
          <Input
            value={email}
            onChange={({ target }) => setemail(target.value)}
            label="Email Address"
            placeholder='User@gmail.com'
            type="text" />
          <Input
            value={password}
            onChange={({ target }) => setpassword(target.value)}
            label="Password"
            placeholder='Min 8 characters'
            type="password" />
          <button type='submit' className='w-full bg-blue-600 text-white py-2 rounded-lg mt-4 cursor-pointer
          transition-colors duration-200 hover:bg-blue-700'>Login</button>
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 border-t border-gray-300"></div>
            <span className="text-sm text-gray-500">OR</span>
            <div className="flex-1 border-t border-gray-300"></div>
          </div>
          <GoogleLogin
            onSuccess={googleHandleSuccess}
            onError={googleHandleError}
            text='continue_with'
            theme='outline'
          />
        </form>
        <p className='mt-4 text-sm text-slate-600'>
          Don't have any account? {" "}
          <Link className='text-blue-800 font-medium cursor-pointer'
            onClick={() => navigate('/sign-up')}
          >Sign up</Link>
        </p>
        <p className='text-sm text-slate-600'>Forgot password? {" "}
          <Link className='text-blue-800 font-medium cursor-pointer'
            onClick={() => navigate('/forgot-password')}
          >Click here</Link>
        </p>
      </div>
    </AuthLayout>
  )
}

export default Login
