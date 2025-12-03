import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Link} from "react-router-dom";
import sign from "./assets/sign.png"

function Navbar() {
  const [count, setCount] = useState(0)

  const handleMenu = () => {

  }

  const handleLocation = () => {

  }

  const handleCareers = () => {

  }

  const handleAbout = () => {

  }

  return (
    <div className="container">
      <nav className="nav">
        <img className="sign" src={sign} alt="Logo" />

        <div className="links">
          <Link to="/menu"><button className="nav_buttons">Menu</button></Link>
          <Link to="/location"><button className="nav_buttons">Location</button></Link>
          <Link to="/careers"><button className="nav_buttons">Careers</button></Link>
          <Link to="/about"><button className="nav_buttons">About Us</button></Link>
        </div>
      </nav>
    </div>
  );
}

export default Navbar