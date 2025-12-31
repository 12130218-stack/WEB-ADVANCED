import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import "../src/styles/Footer.css"; // Make sure you create this CSS file  i
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Company Information Section */}
      

<div className="footer-section">
  <h3>ElectroHub</h3>
  <p>Your one-stop shop for cutting-edge electronics.</p>
  <address>
    <p className="footer-item">
      <FaMapMarkerAlt className="footer-icon" /> Beirut, Downtown District, Lebanon
    </p>
    <p className="footer-item">
      <FaPhone className="footer-icon" /> 
      <a href="tel:+96170012345">+961 70 012 345</a>
    </p>
    <p className="footer-item">
      <FaEnvelope className="footer-icon" /> 
      <a href="mailto:support@electrohub.com">support@electrohub.com</a>
    </p>
  </address>
</div>

        {/* Navigation Links Section */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/terms">Terms of Service</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Social Media Section */}
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} MyStore. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
