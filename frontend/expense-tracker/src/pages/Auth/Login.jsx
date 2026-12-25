import { useContext } from 'react'
import AuthLayout from '../../components/layouts/AuthLayout'
import Input from '../../components/inputs/input';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import axios from "axios";
import { toast } from 'react-toastify';
import { AppContent } from '../../context/AppContext';


const Login = () => {

  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const navigate = useNavigate();

  const {backendUrl, setisLoggedIn, getUserData} = useContext(AppContent);

  // handle login related logic

  const handleLogin = async (e) => { 

    e.preventDefault();

    axios.defaults.withCredentials = true;

    try{

      const {data} = await axios.post(backendUrl + "/api/auth/login", {
        email, password
      });

      if(data.success){

        setisLoggedIn(true);
        toast.success("Login is successfull!");
        await getUserData();
        navigate('/dashboard');

      }else{

        toast.error(data.message);

      }

    }catch(error){

      toast.error(error.response?.data?.message || error.message)

    }

  }

  const googleHandleSuccess = async (credentialResponse) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/auth/google",
        { credential: credentialResponse.credential }
      );

      if (!data.success) {
        toast.error(data.message);
        return;
      }

      setisLoggedIn(true);
      await getUserData();
      toast.success("Google login successful!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  }

  const googleHandleError = () => {
    toast.error("Google login failed. Please try again.");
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
