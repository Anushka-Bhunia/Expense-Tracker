import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layouts/AuthLayout'
import Input from '../../components/inputs/input';
import { GoogleLogin } from '@react-oauth/google';



const SignUp = () => {

  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const navigate = useNavigate();


  const handleLogin = () => {}

  const googleHandleSuccess = async(credentialResponse) => {

    const tokenId = credentialResponse.credential;

    console.log("tokeId: ", tokenId);

  }

  const googleHandleError = () => {

    console.log("Goole login failed!");

  }

  return (
    <div>
      <AuthLayout>
        <div className='lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center'>
          <h3 className='text-xl font-semibold text-black'>Create Account</h3>

          <form onSubmit={handleLogin} className=''>

            <Input
              onChange={(e) => e.target.value}
              label='Name'
              placeholder='John Doe'
              type='text'
              />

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
          transition-colors duration-200 hover:bg-blue-700'>Sign Up</button>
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
            ALready have any account? {" "}
            <Link className='text-blue-800 font-medium cursor-pointer'
              onClick={() => navigate('/login')}
            >Sign In</Link>
          </p>
        </div>
      </AuthLayout>
    </div>
  )
}

export default SignUp
