import React, { useEffect, useState } from 'react'
import Login from '../components/Login'
import Signup from '../components/Signup'
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const AuthPage = () => {
    const {status} = useSelector(state => state.auth)
    const [show,setShow] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        if (status) {
          navigate("/dashboard");
        }
      }, [navigate]);
  return (
    <div className='h-screen w-full flex bg-gradient-to-tl from-indigo-300 to-gray-200'>
        <div className={`w-[95%] mx-auto lg:w-1/2 ${show ? "hidden" : "flex"} items-center justify-center`}>
            <Signup setShow = {setShow}/>
        </div>
        <div className="hidden relative lg:flex lg:w-1/2 justify-center items-center">
            <div className='w-60 h-60 animate-spin bg-gradient-to-tr from-indigo-500 to-pink-500 rounded-full'/>
            <div className='w-full bottom-0  backdrop-blur-lg absolute h-1/2'/>
        </div>
        <div className={`w-[95%] mx-auto lg:w-1/2  ${show ? "flex" : "hidden"} items-center justify-center`}>
            <Login setShow = {setShow}/>
        </div>
    </div>
  )
}

export default AuthPage