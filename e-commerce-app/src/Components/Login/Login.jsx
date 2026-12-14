import React, {useState} from 'react'
import LoginImage from '../../assets/Login.png'
import './Login.css'
import { FcGoogle } from "react-icons/fc";
import { FaArrowRight, FaEye, FaEyeSlash, FaFacebook, FaLock, FaUser } from "react-icons/fa";
import { replace, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {toast} from 'sonner'

const Login = ({setIsLogIn}) => {
  const navigate=useNavigate();
  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');

   const handleLogin=async(e)=>{
      e.preventDefault();

      try {
        const response=await axios.post(
          "http://127.0.0.1:8000/api/login/",
          {
            username:username,
            password:password
          }
        );
        console.log("login response=>",response);
        if(response.status==200){
          localStorage.setItem('token',response.data.token);
          localStorage.setItem('username',response.data.user.username);
          localStorage.setItem('role',response.data.user.role);
          localStorage.setItem('user',JSON.stringify(response.data.user));
          console.log('Login',localStorage.getItem('token'));
          console.log("Role",response.data.user.role);
          navigate('/',{replace:true});
          toast.success("Login Successfully!");
          setIsLogIn(true);
        }
        else{
          toast.error("Invalid Username or Password. Try again!")
        }
      } catch (error) {
        console.error(error.response?.data || error.message);
        toast.error(`${error.response?.data.message || error.message}, Try Again!`);
      }
   }

   const [showPassword,setShowPassword]=useState(false);


  return (
    <div className='login'>
        <div className='login-cont'>
            <div className='left-cont'>
                <h1>Account Login</h1>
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
                  <form action="" onSubmit={handleLogin}>
                    <div className="username">
                      <input type="text" placeholder='Your Username' value={username} onChange={(e)=>setUsername(e.target.value)}/>
                      <FaUser size={13} className='username-icon'/>
                    </div>
                    <div className="password">
                      <input type={showPassword?"text":"password"} placeholder='Your Password' value={password} onChange={(e)=>setPassword(e.target.value)}/>
                      <FaLock size={13} className='password-icon'/>
                      <div className="show-password" onClick={()=>setShowPassword(!showPassword)}>
                        {showPassword?<FaEyeSlash size={14} className='not-show-icon'/>:<FaEye  size={14} className='show-icon'/>}
                      </div>
                    </div>
                    <button type='submit'>Login <FaArrowRight size={13}/></button>
                  </form>
                </div>
                <p className='account'>Don't have a account? <a onClick={()=>navigate('/register',{replace:true})}><span>Create an Account.</span></a></p>
            </div>
            <img src={LoginImage} alt="Login" />
        </div>
    </div>
  )
}

export default Login