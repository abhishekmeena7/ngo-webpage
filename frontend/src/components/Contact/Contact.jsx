import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // You can add form submission logic here
    setFormData({
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      message: ""
    });
  };

  return (
    <div className="contact-container">
      <div className="contact-header">
        <h2>Get in Touch</h2>
        <p>Here to help</p>
      </div>

      <div className="contact-content">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              type="text"
              name="firstName"
              placeholder="First name*"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last name*"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email*"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <textarea
            name="message"
            placeholder="Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
          ></textarea>

          <button type="submit" className="submit-btn">Submit</button>
        </form>

        <div className="contact-info">
          <h3>Inamigos Foundation</h3>
          <p>Ward No. 5, Gram Post, Sipat Ujwal Nagar,</p>
          <p>Bilaspur. Chhattisgarh</p>
          <p>Pin-Code: 495555</p>
          <p>inamigosfoundation@gmail.com</p>
          <p>+91 626 730 9902</p>

          <div className="social-links">
            <h4>Follow Us</h4>
            <a href="#facebook" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="#instagram" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="#x" target="_blank" rel="noopener noreferrer">X</a>
            <a href="#tiktok" target="_blank" rel="noopener noreferrer">TikTok</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
