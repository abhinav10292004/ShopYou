import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom'
import HeroPage from './Components/HeroPage/HeroPage'
import './App.css'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HeroPage/>} />
        <Route path="/login" element={<div>Login Page</div>} />
      </Routes>
    </Router>
  )
}

export default App