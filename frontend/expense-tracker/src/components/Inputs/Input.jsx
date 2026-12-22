import React, { useState } from 'react'
import { Eye, EyeOff } from "lucide-react";

const input = ({value, onChange, placeholder, label, type}) => {

    const [showPassword, setShowPassword] = useState(false);
    
    const togglePassword = () => {
        setShowPassword(!showPassword);
    }

  return (
    <div>
      <label className='text-[13px] text-slate-800'>{label}</label>
      <div className='input-box'>
        <input
            type={type == 'password' ? showPassword ? 'text' : 'password' : type}
            placeholder={placeholder}
            className='w-full bg-transparent outline-none'
            value={value}
            onChange={(e) => onChange(e)}
         />

        {type === "password" && (
            <button type='button' onClick={togglePassword} className="text-slate-500 hover:text-slate-800 cursor-pointer">
                {showPassword ? 
                    <Eye size={18} />:
                    <EyeOff size={18} />
                }
            </button>
        )}
      </div>
    </div>
  )
}

export default input
