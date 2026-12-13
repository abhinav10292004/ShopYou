import React, { useEffect, useState } from 'react'
import './Navbar.css'
import ShopYouLogo from '../assets/ShopYouLogo.png'
import { ShoppingCart, User, Search, Heart, ArrowRight, Compass, Settings2Icon, SettingsIcon, LogOutIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Confirmation from './Confirmation/Confirmation';

const Navbar = ({isLogIn}) => {
    const navigate=useNavigate();

    const [showConfirmation, setShowConfirmation] = useState(false);

    useEffect(() => {
        if (showConfirmation) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [showConfirmation]);

    const handleScroll=(section)=>{
            if(window.location.pathname!=='/'){
                navigate('/',{replace:true});
    
                setTimeout(()=>{
                    document.getElementById(section)?.scrollIntoView({
                        behavior:'smooth'
                    });
                },100);
            }
            else{
                navigate(`#${section}`,{replace:true});
                document.getElementById(section)?.scrollIntoView({
                        behavior:'smooth'
                });
            }
        };

        const handleLogout = async () => {
                try {
                    const token = localStorage.getItem("token");
        
                    console.log('Login');
                    
                    const response = await axios.post(
                        "http://127.0.0.1:8000/api/logout/",
                        {},
                        {
                            headers: {
                                Authorization: `Token ${token}`
                            }
                        }
                    );
        
                    console.log("Logout successfully", response.data);
        
                } catch (error) {
                    console.error("Logout API error:", error.response?.data || error.message);
        
                } finally {
                    localStorage.removeItem("token");
                    localStorage.removeItem("username");
                    navigate("/login");
                    setShowConfirmation(false);
                }
            };
        
  return (
    <div>
        <nav>
            <div onClick={()=>handleScroll('home')} className="logo"><img src={ShopYouLogo} alt="ShopYou Logo" /></div>
            <div className="nav-links">
                <a onClick={()=>handleScroll('home')}>Home</a>
                <a onClick={()=>handleScroll('dress')}>Dresses</a>
                <a onClick={()=>handleScroll('about')}>About Us</a>
                <a onClick={()=>handleScroll('review')}>Reviews</a>
                <a onClick={()=>handleScroll('contact')}>Contact</a>
            </div>
            <div className="icons">
                <Search size={20} />
                <Heart size={20} />
                <ShoppingCart size={20}/>
                {isLogIn?<LogOutIcon size={20} onClick={()=>setShowConfirmation(true)}/>:<a onClick={()=>navigate('/login',{replace:true})}><User size={20} /></a>}
            </div>
            {showConfirmation && (
                <Confirmation
                    onCancel={() => setShowConfirmation(false)}
                    onConfirm={handleLogout}
                />
            )}
        </nav>
    </div>
  )
}

export default Navbar