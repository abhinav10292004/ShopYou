import {BrowserRouter as Router, Routes, Route, Link, Navigate} from 'react-router-dom'
import HeroPage from './Components/HeroPage/HeroPage'
import './App.css'
import Footer from './Components/Footer'
import Login from './Components/Login/Login'
import Navbar from './Components/Navbar'
import Register from './Components/Register/Register'

const App = () => {
  const token=localStorage.getItem('token')
  console.log('App token',token);

  const isAuthenticated=()=>{
    return !!localStorage.getItem('token');
  };

  const GuestRoute=({children})=>{
    return isAuthenticated()?<Navigate to="/" replace/>:children;
  }

   const ProtectedRoute=({children})=>{
    return isAuthenticated()?children:<Navigate to="/login" replace/>;
  }
  
  return (
    <Router>
      <Navbar isLogIn={!!localStorage.getItem('token')}/>
      <Routes>
        <Route path="/register" element={<GuestRoute><Register/></GuestRoute>} />
        <Route path="/login" element={<GuestRoute><Login/></GuestRoute>} />
        <Route path="/" element={<HeroPage/>} />
      </Routes>
      <Footer/>
    </Router>
  )
}

export default App