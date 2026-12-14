import {BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation} from 'react-router-dom'
import HeroPage from './Components/HeroPage/HeroPage'
import './App.css'
import Footer from './Components/Footer'
import Login from './Components/Login/Login'
import Navbar from './Components/Navbar'
import Register from './Components/Register/Register'
import {Toaster} from 'sonner'
import { useState } from 'react'
import AddCategory from './Components/Admin/AddCategory/AddCategory'
import AdminDashBoard from './Components/Admin/AdminDashBoard/AdminDashBoard'
import Unauthorized from './Components/Unauthorized/Unauthorized'

const isAuthenticated=()=>{
  return !!localStorage.getItem('token');
};

const isAdmin=()=>{
  return localStorage.getItem('role')==='admin'
}

const GuestRoute=({children})=>{
  return isAuthenticated()?<Navigate to="/" replace/>:children;
}

const ProtectedRoute=({children})=>{
  return isAuthenticated()?children:<Navigate to="/login" replace/>;
}

const AdminRoute=({children})=>{
  return isAuthenticated()&&isAdmin()?children:<Navigate to="/unautherized-access" replace/>;
}

const AppContent = () => {
  const [isLogIn, setIsLogIn] = useState(
    !!localStorage.getItem('token')
  );

  const location=useLocation();
  const isAdminPage=location.pathname.startsWith('/admin') || location.pathname.startsWith('/unautherized-access');

  return (
    <>
      {!isAdminPage && 
        <Navbar setIsLogIn={setIsLogIn} isLogIn={isLogIn} isAdmin={isAdmin()}/>
      }

      <Toaster
        position="top-right"
        richColors
        closeButton
        duration={3000}
      />

      <Routes>
        <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />

        <Route path="/login" element={<GuestRoute><Login setIsLogIn={setIsLogIn} /></GuestRoute>} />

        <Route path="/" element={<HeroPage setIsLogIn={setIsLogIn} isLogIn={isLogIn} isAdmin={isAdmin()}/>} />

        <Route path="/unautherized-access" element={<Unauthorized/>} />


        {/* Admin */}

        <Route path='/admin' element={
          <AdminRoute>
            <AdminDashBoard/>
          </AdminRoute>
        }/>

        <Route path="/admin/add-category" element={
          <AdminRoute>
            <AddCategory/>
          </AdminRoute>
        } />
      </Routes>

      {!isAdminPage && <Footer/>}
    </>
  )
}

const App = () => {
  return (
    <Router>
      <AppContent/>
    </Router>
  )
}

export default App
