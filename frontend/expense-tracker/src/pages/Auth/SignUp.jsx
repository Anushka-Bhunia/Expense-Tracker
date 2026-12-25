import { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layouts/AuthLayout'
import Input from '../../components/inputs/input';
import { GoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import { AppContent } from '../../context/AppContext';
import { toast } from 'react-toastify';



const SignUp = () => {

  const [name, setName] = useState(null);
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const navigate = useNavigate();

  const { backendUrl, setisLoggedIn, getUserData } = useContext(AppContent);


  const handleLogin = async (e) => {

    e.preventDefault();

    axios.defaults.withCredentials = true;

    try {

      const { data } = await axios.post(backendUrl + "/api/auth/register", {
        name, email, password
      });

      if (data.success) {

        setisLoggedIn(true);
        toast.success("Registration is Successfull!");
        await getUserData();
        navigate('/dashboard');

      }

    } catch (error) {

      toast.error(error.message);

    }

  }

  const googleHandleSuccess = async (credentialResponse) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/auth/google",
        {
          credential: credentialResponse.credential
        }
      );

      if (data.success) {
        setisLoggedIn(true);
        await getUserData();

        toast.success("Google login successful!");
        navigate("/dashboard");
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      toast.error(
        error.response?.data?.message || error.message
      );
    }
  };

  const googleHandleError = () => {
    toast.error("Google login failed. Please try again.");
  }

  return (
    <div>
      <AuthLayout>
        <div className='lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center'>
          <h3 className='text-xl font-semibold text-black'>Create Account</h3>

          <form onSubmit={handleLogin} className=''>

            <Input
              onChange={({target}) => setName(target.value)}
              label='Name'
              value={name}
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
