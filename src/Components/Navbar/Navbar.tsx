
import { useState } from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes,faBars } from "@fortawesome/free-solid-svg-icons";
interface LinkItem {
  name: string;
  url: string;
};


interface NavbarProps {
  logoSrc: string;
  brandName: string;
  links: LinkItem[];
  onLoginClick: () => void;
};

const Navbar = ({ logoSrc, brandName, links, onLoginClick }: NavbarProps) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
  
  return (
    <header className="navbar">
      <div className="navbar-container">


        <div className="logo">
          <img src={logoSrc} alt={`${brandName} logo`} />
          <img src={brandName} alt={`${brandName} logo`} />
  
        </div>

  
      <ul className={`nav-links ${isOpen ? "active" : ""}`}>
            {links.map((link, index) => (
              <li key={index}>
                <NavLink
                  to={`${link.url === "home" ? "" : link.url}`}
                  className={({ isActive }: { isActive: boolean }) => (isActive ? "active-link" : "")}
                  onClick={() => setIsOpen(false)}
                  >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        <button className={`login-btn ${isOpen ? "show" : ""}`} onClick={onLoginClick}>
               Login
           
        </button>
      
      
    
    <button className={`menu-toggle ${isOpen ? "open" : ""}`} onClick={() => setIsOpen(!isOpen)}>
   <FontAwesomeIcon icon={isOpen ? faTimes : faBars} />
          </button>
      </div>
    </header>
  );
};

export default Navbar;
