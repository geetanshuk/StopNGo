import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Link} from "react-router-dom";
import sign from "./assets/sign.png";
import Navbar from "./Navbar";
import Front from "./Front";
import Wraps from "./Wraps";
import Menu from "./Menu";
import SimpleFooter from "./SimpleFooter";
import GoogleMap from "./GoogleMap";


function App() {
  return (
    <div>
      <Navbar />
      <Front />
      <Menu />
      <Wraps />
      <GoogleMap />
      <SimpleFooter />
    </div>
  )
  
}

export default App
