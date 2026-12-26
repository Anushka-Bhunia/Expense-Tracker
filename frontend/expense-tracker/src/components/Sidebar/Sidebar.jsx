import { useContext, useState } from 'react'
import { UserPlus, LayoutGrid, CircleDollarSign, HandCoins, LogOut } from 'lucide-react';
import { AppContent } from '../../context/AppContext';
import axios from "axios";

const Sidebar = ({ className }) => {

  const [profileImage, setProfileImage] = useState(null);

  const { backendUrl, userData } = useContext(AppContent);

  const handleImageUpload = async (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();

    formData.append("profileImage", file);

    try {

      const { data } = await axios.post(
        backendUrl + "/api/user/upload-profile",
        formData,
        {
          withCredentials: true
        }
      );

      if (data.success) {
        setProfileImage(data.profileImage);
        alert("Profile image uploaded!");
      } else {
        alert(data.message || "Image upload failed");
      }

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || error.message || "Image upload failed");
    }
  };

  return (
    <div className={`w-50 ${className} min-h-screen p-4 flex flex-col items-center bg-slate-800 text-white`}>
      <div className='flex flex-col items-center mb-10 mt-10'>

        <label htmlFor="profile-upload">
          <div className="h-20 w-20 border-2 border-white rounded-full overflow-hidden cursor-pointer bg-slate-200 flex items-center justify-center">

            {profileImage || userData?.profileImage ? (
              <img
                src={profileImage || userData.profileImage}
                className="w-full h-full object-cover"
                alt="Profile"
              />
            ) : (
              <UserPlus size={30} className="text-slate-900" />
            )}

          </div>
        </label>

        <input
          type="file"
          id="profile-upload"
          accept="image/*"
          className="hidden"
          onChange={handleImageUpload}
        />

        <p>{userData?.name}</p>

      </div>
      <div className='flex w-full flex-col gap-2'>
        <button className='flex w-full flex-row items-center gap-3 rounded-lg px-4 py-3 cursor-pointer transition-all duration-200 hover:bg-slate-700 hover:translate-x-1 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400'>
          <LayoutGrid />
          <span>Dashboard</span>
        </button>
        <button className='flex w-full flex-row items-center gap-3 rounded-lg px-4 py-3 cursor-pointer transition-all duration-200 hover:bg-slate-700 hover:translate-x-1 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400'>
          <CircleDollarSign />
          <span>Income</span>
        </button>
        <button className='flex w-full flex-row items-center gap-3 rounded-lg px-4 py-3 cursor-pointer transition-all duration-200 hover:bg-slate-700 hover:translate-x-1 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400'>
          <HandCoins />
          <span>Expense</span>
        </button>
        <button className='flex w-full flex-row items-center gap-3 rounded-lg px-4 py-3 cursor-pointer transition-all duration-200 hover:bg-red-500/20 hover:text-red-300 hover:translate-x-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400'>
          <LogOut />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )
}

export default Sidebar
