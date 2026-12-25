import React, { useContext, useState } from 'react'
import password from "../../assets/images/password.png";
import AuthLayout from '../../components/layouts/AuthLayout';
import { Eye, EyeOff, Mail } from 'lucide-react';
import { AppContent } from '../../context/AppContext';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FogotPassword = () => {

  const [email, setEmail] = useState("");
  const [otp, setotp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isEmailSent, setisEmailSent] = useState(false);
  const [isOtpSubmitted, setisOtpSubmitted] = useState(false);
  const [passwordReset, setpasswordReset] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const { backendUrl } = useContext(AppContent);

  axios.defaults.withCredentials = true;

  const onSubmitEmail = async (e) => {

    e.preventDefault();

    try {

      const { data } = await axios.post(backendUrl + "/api/auth/send-password-otp", { email });

      data.success ? toast.success(data.message) : toast.error(data.message);
      data.success && setisEmailSent(true);

    } catch (error) {

      toast.error(error.response?.data?.message || error.message);

    }

  }

  const onSubmitOTP = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        backendUrl + "/api/auth/verify-password-otp",
        {
          email,
          otp
        }
      );

      if (data.success) {
        toast.success("OTP verified successfully!");
        setotp(otp);
        setisOtpSubmitted(true);
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      toast.error(
        error.response?.data?.message || error.message
      );
    }
  };

  const onSubmitPassword = async (e) => {

    e.preventDefault();

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {

      const { data } = await axios.post(backendUrl + "/api/auth/reset-password", {
        email,
        otp,
        newPassword
      });

      if (data.success) {
        toast.success("Password is saved successfully!");
        navigate('/login');
      } else {
        toast.error(data.message);
      }

    } catch (error) {

      toast.error(error.response?.data?.message || error.message);

    }

  }

  const togglePassword = () => {
    setShowPassword(!showPassword);
  }

  return (
    <div className='flex flex-col gap-20'>
      <div className='px-12 pt-8'>
        <h3>Expense Tracker</h3>
      </div>
      <div className='flex justify-center items-center gap-10'>
        <div>
          <h3>Forgot Password</h3>
          <p className='text-xs text-slate-600'>Enter your email and we'll send you a link to reset password.</p>

          {/* Email Id form */}

          {!isEmailSent &&
            <form action="" className='mt-10' onSubmit={onSubmitEmail}>
              <div className="input-box">
                {/* Email */}
                <input
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder='Enter your email'
                  className='outline-none w-full'
                  type="text" />
                <Mail className='text-slate-500' />
              </div>
              <button type='submit' className='w-full bg-blue-600 text-white 
              py-2 rounded-lg mt-4 cursor-pointer
              transition-colors duration-200 hover:bg-blue-700'>Submit</button>
            </form>
          }

          {/* OTP Form */}
          {!isOtpSubmitted && isEmailSent && 
            <form action="" className='mt-10' onSubmit={onSubmitOTP}>
              <div className="input-box">
                <input
                  value={otp}
                  onChange={(e) => setotp(e.target.value)}
                  placeholder='Enter the verification code'
                  className='outline-none w-full'
                  type="text" />
              </div>
              <button type='submit' className='w-full bg-blue-600 text-white py-2 
            rounded-lg mt-4 cursor-pointer
            transition-colors duration-200 hover:bg-blue-700'>Submit</button>
            </form>
          }

          {/* Password Reset Form */}

          {
            !passwordReset && isOtpSubmitted && isEmailSent && 
            <form action="" onSubmit={onSubmitPassword}>
              <div className="flex flex-col gap-5">

                {/* New Password */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">
                    New Password
                  </label>

                  <div className="input-box flex items-center justify-between">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
                      required
                      className="outline-none w-full"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-slate-500 cursor-pointer"
                    >
                      {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                    </button>
                  </div>

                  {/* Confirm Password */}
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-slate-700">
                      Confirm Password
                    </label>

                    <div className="input-box flex items-center justify-between">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm your password"
                        required
                        className="outline-none w-full"
                      />

                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="text-slate-500"
                      >
                        {showConfirmPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <button type='submit' className='w-full bg-blue-600 text-white py-2 rounded-lg mt-4 cursor-pointer transition-colors duration-200 hover:bg-blue-700'>Submit</button>
            </form>
          }

        </div>
        <div>
          <img src={password} alt="" className='w-120' />
        </div>

      </div>
    </div>
  )
}

export default FogotPassword
