import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import wraps from "./assets/wraps.png"

function Wraps() {

  return (
    <div className="front_cover">
      <div className="section_right">
        <h2>Stop N Go</h2>
        <p>Welcome to Stop N Go Gas Station, your go-to stop for fuel and fresh, hot food on the go! Whether you’re craving piping hot pizza, tasty wraps, or other quick bites, we’ve got you covered. Stop by, grab something delicious, and keep rolling—fast, fresh, and ready whenever you are!</p>
      </div>
      <div className="section_left">
        <img className="main" src={wraps} alt="Logo" />
      </div>
      
    </div>
  );
}

export default Wraps