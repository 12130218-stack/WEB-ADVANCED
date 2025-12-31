import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Make sure Bootstrap is imported
import './styles/About.css';  // Custom styles if needed

function About() {
  return (
    <div className="about-container">
      <div className="container py-5">
        <div className="row">
          <div className="col-lg-6 col-md-12">
            <h2 className="about-title text-center text-lg-start">About Us</h2>
            <p className="about-text">
              We are a team of dedicated professionals committed to providing excellent services and solutions to help businesses thrive. Our team is passionate about innovation and strives to exceed expectations.
            </p>
            <p className="about-text">
              Our goal is to offer high-quality products and services that create lasting value for our customers. We work closely with each client to understand their unique needs and provide tailored solutions.
            </p>
          </div>
          <div className="col-lg-6 col-md-12">
            <img
              src="/images/about.png" 
              alt="About Us"
              className="img-fluid rounded shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
