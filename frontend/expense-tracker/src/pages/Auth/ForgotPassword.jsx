import React, { useState } from 'react'
import password from "../../assets/images/password.png";
import AuthLayout from '../../components/layouts/AuthLayout';
import { Eye, EyeOff, Mail } from 'lucide-react';

const FogotPassword = () => {

  const [email, setEmail] = useState("");
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
          <form action="" className='mt-10'>
            <div className="">
              {/* Email */}
              {/* <input
                onChange={(e) => e.target.value}
                placeholder='Enter your email'
                className='outline-none w-full'
                type="text" />
              <Mail className='text-slate-500' /> */}

              {/* Otp Verification */}
              {/* <input 
                onChange={(e) => e.target.value}
                placeholder='Enter the verification code'
                className='outline-none w-full'
                type="text" /> */}

              {/* Reset Password */}
              {/* Reset Password */}
              <div className="flex flex-col gap-5">

                {/* New Password */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">
                    New Password
                  </label>

                  <div className="input-box flex items-center justify-between">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter new password"
                      className="outline-none w-full"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-slate-500"
                    >
                      {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">
                    Confirm Password
                  </label>

                  <div className="input-box flex items-center justify-between">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm your password"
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
            <button type='submit' className='w-full bg-blue-600 text-white py-2 rounded-lg mt-4 cursor-pointer
          transition-colors duration-200 hover:bg-blue-700'>Submit</button>
          </form>

        </div>
        <div>
          <img src={password} alt="" className='w-120' />
        </div>

      </div>
    </div>
  )
}

export default FogotPassword
