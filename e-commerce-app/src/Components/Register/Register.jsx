import React, { useState } from 'react'
import './Register.css'
import {  replace, useNavigate } from 'react-router-dom'
import RegisterImage from  '../../assets/Register.png'
import { FcGoogle } from "react-icons/fc";
import { FaArrowRight, FaEye, FaEyeSlash, FaFacebook, FaLock, FaUser } from "react-icons/fa";
import axios from 'axios';
import { toast } from 'sonner';




const Register = () => {
    const navigate=useNavigate();
    const [showPassword,setShowPassword]=useState(false);
    const [username,setUsername]=useState('');
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [confirmPassowrd,setConfirmPassword]=useState('');

    const handleRegister=async(e)=>{
      e.preventDefault();
      if (username && email && password && confirmPassowrd) {
        if (confirmPassowrd===password) {
          try {
            const response=await axios.post(
              "http://127.0.0.1:8000/api/register/",
              {
                username:username,
                email:email,
                password:password
              }
            );
            console.log("register response=>",response);
            if (response.status===201) {
              setUsername("");
              setEmail("");
              setPassword("");
              setConfirmPassword("");
              toast.success("Registered Successfully!")
            }
          } catch (error) {
            console.error(error.response?.data || error.message);
            toast.error(`${error.response?.data.username[0] || error.message}, Try Again!`);
          }
        } else {
          toast.error("Password and Confirm Password do not match, Try Again!");
        }
      } else {
        toast.error("Please fill all the Fields!");
      }
    }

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
                <form action="" onSubmit={handleRegister}>
                  <div className="username">
                    <input type="text" placeholder='Full Name/Username' value={username} onChange={(e)=>setUsername(e.target.value)}/>
                    <FaUser size={13} className='username-icon'/>
                  </div>
                  <div className="username">
                    <input type="email" placeholder='Email Address' value={email} onChange={(e)=>setEmail(e.target.value)} />
                    <FaUser size={13} className='username-icon'/>
                  </div>
                  <div className="password">
                    <input type={showPassword?"text":"password"} placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)}/>
                    <FaLock size={13} className='password-icon'/>
                    <div className="show-password" onClick={()=>setShowPassword(!showPassword)}>
                      {showPassword?<FaEyeSlash size={14} className='not-show-icon'/>:<FaEye  size={14} className='show-icon'/>}
                    </div>
                  </div>
                  <div className="password">
                    <input type={showPassword?"text":"password"} placeholder='Confirm Password'  value={confirmPassowrd} onChange={(e)=>setConfirmPassword(e.target.value)}/>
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