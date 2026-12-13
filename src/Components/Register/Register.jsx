import React, { useState } from 'react'
import './Register.css'
import {  replace, useNavigate } from 'react-router-dom'
import RegisterImage from  '../../assets/Register.png'
import { FcGoogle } from "react-icons/fc";
import { FaArrowRight, FaEye, FaEyeSlash, FaFacebook, FaLock, FaUser } from "react-icons/fa";
import axios from 'axios';


const Register = () => {
    const navigate=useNavigate();
    const [showPassword,setShowPassword]=useState(false);
  return (
    <div className='register'>
        {/* <p onClick={()=>navigate('/login',{replace:true})}>back</p> */}
        <div className="register-container">
          <div className="left">
            <img src={RegisterImage} alt="Register" />
          </div>
          <div className="right">
              <h2>Account Register</h2>
              <p>Get start with ShopYou</p>
              <div className='google-facebook-cont'>
                <div className='google'>
                  <FcGoogle size={18}/> Google
                </div>
                <div className='facebook'>
                  <FaFacebook size={18} color="#1877F2"/> Facebook
                </div>
              </div>
              <div className='or'>
                <div></div>
                <p>or</p>
                <div></div>
              </div>
              <div className='form'>
                <form action="">
                  <div className="username">
                    <input type="text" placeholder='Full Name/Username' />
                    <FaUser size={13} className='username-icon'/>
                  </div>
                  <div className="username">
                    <input type="email" placeholder='Email Address' />
                    <FaUser size={13} className='username-icon'/>
                  </div>
                  <div className="password">
                    <input type={showPassword?"text":"password"} placeholder='Password'/>
                    <FaLock size={13} className='password-icon'/>
                    <div className="show-password" onClick={()=>setShowPassword(!showPassword)}>
                      {showPassword?<FaEyeSlash size={14} className='not-show-icon'/>:<FaEye  size={14} className='show-icon'/>}
                    </div>
                  </div>
                  <div className="password">
                    <input type={showPassword?"text":"password"} placeholder='Confirm Password'/>
                    <FaLock size={13} className='password-icon'/>
                    <div className="show-password" onClick={()=>setShowPassword(!showPassword)}>
                      {showPassword?<FaEyeSlash size={14} className='not-show-icon'/>:<FaEye  size={14} className='show-icon'/>}
                    </div>
                  </div>
                  <button type='submit'>Login <FaArrowRight size={13}/></button>
                </form>
              </div>
              <p className='account'>Already have a account? <a onClick={()=>navigate('/login',{replace:true})}><span>Login into Account.</span></a></p>
          </div>
        </div>
    </div>
  )
}

export default Register