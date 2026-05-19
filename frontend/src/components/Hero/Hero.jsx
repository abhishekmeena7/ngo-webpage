import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <div className="container">
      <div className="main-text">
        <h1>Making a Difference</h1>
      </div>

      <div className="get-involved">
        <div className="left-get-involved">
          <p>
            Join us in our mission to fight poverty and promote social justice.
            Together, we can make a meaningful impact and create a better world
            for all
          </p>
        </div>

        <span className="get-btn">Get Involved</span>
      </div>

      <div className="hero-img">
        <div>
          <img
            src="https://give.do/blog/wp-content/uploads/2022/11/banner.png"
            alt=""
          />
        </div>
        <div>
          <img
            src="https://bjsm.org.in/wp-content/uploads/2024/01/Donate-to-Tree-Plantation-in-India-1-750x510.jpg"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
