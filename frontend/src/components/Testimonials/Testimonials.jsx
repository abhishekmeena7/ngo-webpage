import React from "react";
import "./Testimonials.css";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      quote: "As a single mother, I felt invisible. Through their employment training and ongoing support, I not only found a job, I found my voice. I'll never forget the way they treated me with respect, patience, and hope.",
      author: "Rivka A."
    },
    {
      id: 2,
      quote: "It's rare to find an organization so deeply rooted in Jewish values that also pushes boundaries with innovative programs. Their impact in our community has been nothing short of transformative.",
      author: "Rabbi Eli M."
    },
    {
      id: 3,
      quote: "The tutoring center changed everything. My kids went from falling behind to loving school again. It wasn't just education it was empowerment for our whole family.",
      author: "Amal H."
    }
  ];

  return (
    <div className="testimonials-container">
      <div className="testimonials-header">
        <h2>Testimonials</h2>
      </div>
      
      <div className="testimonials-grid">
        {testimonials.map(testimonial => (
          <div key={testimonial.id} className="testimonial-card">
            <p className="testimonial-quote">"{testimonial.quote}"</p>
            <p className="testimonial-author">{testimonial.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
