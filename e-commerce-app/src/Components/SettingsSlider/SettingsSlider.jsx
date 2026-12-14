
import React, { useState } from 'react';
import './SettingsSlider.css';
import User from '../../assets/user.png'

import {
  UserRound,
  History,
  LogOut,
  RotateCcw,
  ShieldCheck,
  FileText,
  CreditCard,
  CircleHelp,
  PlusCircle,
  FolderPlus,
  Tags,
  TicketPercent,
  Star,
  ChevronRight,
  X,
  ShoppingBag,
  Store,
  Box,
  Gift,
  Package,
  UserRoundCog
} from 'lucide-react';

import {
  FaTshirt,
  FaUser
} from 'react-icons/fa';
import { replace, useNavigate } from 'react-router-dom';

const SettingsSlider = ({setShowSettingsSilder,setShowConfirmation,isAdmin}) => {

  const navigate=useNavigate();

  const user=JSON.parse(localStorage.getItem('user'));
  console.log('SettingsSlider',user)

  return (
    <div className="settings-slider open">
      <div className="settings-slider-relative">
        <header>
          <div>
            <FaUser/>
            <h3>User Details</h3>
          </div>
          <X onClick={()=>{setShowSettingsSilder(false)}} size={18}/>
        </header>
        <div className="user-details">
          <div className='user-details-flex'>
            <img src={User} alt="" />
            <div>
              <h4 style={{ textTransform: 'uppercase' }}>{user?.username}</h4>
              <p>{user?.email}</p>
              <span
                  className="role"
                  style={{ backgroundColor: isAdmin ? 'green' : 'rgb(118, 59, 201)' }}
              >
                  {user?.role}
              </span>
            </div>
          </div>
          {isAdmin?<button onClick={()=>{navigate('/admin');setShowSettingsSilder(false)}}><UserRoundCog size={15}/> Admin Dasbord</button>:<></>}
        </div>
        <hr style={{ marginLeft: '20px',width: '90%' }} />


        <div className="settings-content">
          <div className="my-account">
            <div className="header">
              <FaUser size={15}/>
              <h1>MY ACCOUNT</h1>
            </div>
            <div className='body'>
              <div className="body-content">
                <div className='left'>
                  <UserRound size={14}/>
                  <p>Edit Profile</p>
                </div>
                <ChevronRight size={14}/>
              </div>
              <div className="body-content">
                <div className='left'>
                  <History size={14}/>
                  <p>Order History</p>
                </div>
                <ChevronRight size={14}/>
              </div>
            </div>
          </div>
          <hr />
          {isAdmin?<div className="store-management">
            <div className="header">
              <Store size={15}/>
              <h1>STORE MANAGEMENT</h1>
            </div>
            <div className='body'>
              <div className="body-content">
                <div className='left'>
                  <PlusCircle size={14}/>
                  <p>Add Product</p>
                </div>
                <ChevronRight size={14}/>
              </div>
              <div className="body-content">
                <div className='left'>
                  <FaTshirt size={14}/>
                  <p>Manage Product</p>
                </div>
                <ChevronRight size={14}/>
              </div>
              <div className="body-content" onClick={() => {navigate('/admin/add-category');setShowSettingsSilder(false);}}>
                  <div className="left">
                      <FolderPlus size={14}/>
                      <p>Add Category</p>
                  </div>
                  <ChevronRight size={14}/>
              </div>
              <div className="body-content">
                <div className='left'>
                  <Tags size={14}/>
                  <p>Manage Category</p>
                </div>
                <ChevronRight size={14}/>
              </div>
              <div className="body-content">
                <div className='left'>
                  <Box size={14}/>
                  <p>Inventory Management</p>
                </div>
                <ChevronRight size={14}/>
              </div>
              <div className="body-content">
                <div className='left'>
                  <ShoppingBag size={14}/>
                  <p>Order Management</p>
                </div>
                <ChevronRight size={14}/>
              </div>
            </div>
            <hr />
          </div>:<></>}
          {isAdmin?<div className="store-management">
            <div className="header">
              <Gift size={15}/>
              <h1>CUSTOMER &amp; PROMOTIONS</h1>
            </div>
            <div className='body'>
              <div className="body-content">
                <div className='left'>
                  <TicketPercent size={14}/>
                  <p>Coupons &amp; Discounts</p>
                </div>
                <ChevronRight size={14}/>
              </div>
              <div className="body-content">
                <div className='left'>
                  <Star size={14}/>
                  <p>Review Management</p>
                </div>
                <ChevronRight size={14}/>
              </div>
              <div className="body-content">
                <div className='left'>
                  <RotateCcw size={14}/>
                  <p>Returns &amp; Refund Management</p>
                </div>
                <ChevronRight size={14}/>
              </div>
            </div>
            <hr />
          </div>
          :<></>}
          
          {!isAdmin?<div className="policy-information">
            <div className="header">
              <ShieldCheck size={15}/>
              <h1>POLICIES &amp; INFORMATION</h1>
            </div>
            <div className="body">
              <div className="body-content">
                <div className="left">
                  <Package size={14}/>
                  <p>Shipping Policy</p>
                </div>
                <ChevronRight size={14}/>
              </div>
              <div className="body-content">
                <div className="left">
                  <RotateCcw size={14}/>
                  <p>Return &amp; Refund Policy</p>
                </div>
                <ChevronRight size={14}/>
              </div>
              <div className="body-content">
                <div className="left">
                  <ShieldCheck size={14}/>
                  <p>Privacy Policy</p>
                </div>
                <ChevronRight size={14}/>
              </div>
              <div className="body-content">
                <div className="left">
                  <FileText size={14}/>
                  <p>Terms &amp; Conditions</p>
                </div>
                <ChevronRight size={14}/>
              </div>
              <div className="body-content">
                <div className="left">
                  <CreditCard size={14}/>
                  <p>Payment Policy</p>
                </div>
                <ChevronRight size={14}/>
              </div>
              <div className="body-content">
                <div className="left">
                  <CircleHelp size={14}/>
                  <p>Help &amp; Support</p>
                </div>
                <ChevronRight size={14}/>
              </div>
            </div>
            <hr />
          </div>:<></>}
        </div>




        <footer>
          <div className='logout' onClick={()=>{setShowConfirmation(true);setShowSettingsSilder(false);}}>
            <LogOut size={18}/>
            <span>LogOut</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default SettingsSlider;
