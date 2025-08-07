import React from 'react';
import IceBreakerLogo from '../assets/IceBreaker.png'; // Make sure the path is correct

const About = () => {
  return (
    <div className="about-page">
      <div className="title-container">
        <h1>About IceBreaker</h1>
        <img
          src={IceBreakerLogo}
          alt="IceBreaker Logo"
          style={{ width: '150px', marginTop: '1rem' }}
        />
      </div>
      <p>
        IceBreaker is a lightweight forum that helps graduate students and young professionals
        connect through simple, human conversations about careers, research, and real-life experiences.
      </p>
    </div>
  );
};

export default About;
