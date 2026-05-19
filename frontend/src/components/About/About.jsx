import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-section">
      <div className="left-part">
        <img
          src="https://youngscholarz.com/wp-content/uploads/2021/10/education.jpeg"
          alt=""
        />
      </div>

      <div className="right-part">
          <h1>Get to Know Us Better</h1>

          <p>
            InAmigos Foundation (founded Sept 23, 2020 by Mr. Govind Shukla) is a
            Section 8 non-profit based in Chhattisgarh. We hold 80G & 12A
            certifications, CSR-1 registration, NITI Aayog listing and IAF
            ISO 9001:2015 certification — ensuring transparency, quality and
            partnership readiness. Our key initiatives include Seva, Bachpanshala,
            Jeev, Udaan, Prakriti and Vikas focused on food, education, animal
            welfare, women empowerment, environment and youth employability.
          </p>

          <p>
            With a network of professionals, volunteers and corporate partners,
            we channel contributions to practical programs across India. Join us
            to create lasting social impact.
          </p>
      </div>
    </div>
  );
};

export default About;
