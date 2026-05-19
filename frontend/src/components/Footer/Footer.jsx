import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-section">
          <img src="https://inamigosfoundation.org.in/public/storage/settings/174421468011.jpg" alt="Inamigos logo" className="footer-logo" />
          <h4>Inamigos Foundation</h4>
          <p>
            Uniting communities through service, education, environment and
            empowerment initiatives.
          </p>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="footer-social">
            <a href="#facebook" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="#instagram" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="#x" target="_blank" rel="noopener noreferrer">X</a>
            <a href="#tiktok" target="_blank" rel="noopener noreferrer">TikTok</a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Useful Links</h4>
          <ul>
            <li><a href="#events">Events</a></li>
            <li><a href="#volunteers">Volunteers</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#categories">Categories</a></li>
            <li><a href="#pages">Pages</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section newsletter">
          <h4>Contact</h4>
          <p>Contact Us</p>
          <p>Ward No. 5, Gram Post, Sipat Ujwal Nagar,</p>
          <p>Bilaspur. Chhattisgarh</p>
          <p>Pin-Code: 495555</p>
          <p>inamigosfoundation@gmail.com</p>
          <p>+91 626 730 9902</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2035 Inamigos Foundation. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
