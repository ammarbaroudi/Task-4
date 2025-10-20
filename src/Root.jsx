import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Logo from "/assets/images/Logo.png"
import Flora from "/assets/images/Flora.png"
import Footer from "./Components/Footer/Footer.tsx"
  const navLinks = [
    { name: "Home", url: "home" },
    { name: "About", url: "about" },
    { name: "Service", url: "service" },
    { name: "New Property", url: "newProperty" },
    { name: "Contact", url: "contact" },
  ];

  const handleLogin = () => {
    alert("Login button clicked!");
  };
const Root = () => {
  return (
  <div className="App">
      <Navbar
        logoSrc={Logo}
        brandName={Flora}
        links={navLinks}
        onLoginClick={handleLogin}
      />
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default Root
