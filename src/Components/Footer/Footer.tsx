import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section logo-section">
          <div className="footer-logo">
            <div className="logo-img">

            <img src="./assets/images/Logo.png" alt="Flora logo" className="logo-img" />
            </div>
            <div className="flora-img">

            <img src="./assets/images/Flora.png" alt="Flora logo" className="logo-img" />
            </div>
          </div>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet
            tempus felis vitae sit est quisque.
          </p>
        </div>


        <div className="footer-section">
          <h3>Service</h3>
          <ul>
            <li>Payment & Tax</li>
            <li>Features</li>
            <li>View Booking</li>
            <li>Support</li>
          </ul>
        </div>


        <div className="footer-section">
          <h3>About</h3>
          <ul>
            <li>About us</li>
            <li>News</li>
            <li>Pricing</li>
            <li>New Property</li>
          </ul>
        </div>

        
        <div className="footer-section">
          <h3>Our Location</h3>
          <p>2972 Westheimer Rd. Santa Ana, Illinois 85486</p>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>


      <div className="footer-bottom">
        <p>Copyright 2024 flora. All Rights Reserved</p>
        <div className="footer-links">
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
