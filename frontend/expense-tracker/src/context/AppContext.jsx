import React from 'react'
import { createContext, useState } from 'react'
import axios from "axios";
import {toast} from "react-toastify";
import { useEffect } from 'react';

export const AppContent = createContext();

export const AppContextProvider = (props) => {

  const [isLoggedIn, setisLoggedIn] = useState(false);
  const [userData, setuserData] = useState(false);

  const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

  axios.defaults.withCredentials = true;

  const getAuthState = async (req, res) => {

    try {

      const { data } = await axios.get(backendUrl + "/api/auth/is-auth");

      if (data.success) {
        setisLoggedIn(true);
        getUserData();
      }

    } catch (error) {

      toast.error(error.response?.data?.message || error.message);

    }

  }
  const getUserData = async (req, res) => {

    try {

      const { data } = await axios.get(backendUrl + "/api/user/data");

      data.success ? setuserData(data.userData) : toast.error(data.message);

    } catch (error) {

      toast.error(error.response?.data?.message || error.message);

    }
  }

  useEffect(() => {
    getAuthState();
  }, []);

  const value = {
    backendUrl,
    isLoggedIn,
    setisLoggedIn,
    userData,
    setuserData,
    getUserData
  }

  return (
    <AppContent.Provider value={value}>
      {props.children}
    </AppContent.Provider>
  );
}


