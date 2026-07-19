import React from 'react';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'John Doe',
      role: 'CEO, Tech Corp',
      avatar: '👨‍💼',
      content: 'Working with Mohit has been an absolute pleasure. His attention to detail and technical expertise is outstanding. He delivered our project ahead of schedule with exceptional quality.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Jane Smith',
      role: 'Product Manager',
      avatar: '👩‍💼',
      content: 'Mohit is a brilliant developer who truly understands user experience. He transformed our vision into a beautiful, functional product that our users love.',
      rating: 5,
    },
    {
      id: 3,
      name: 'David Johnson',
      role: 'CTO, Startup Inc',
      avatar: '👨‍💻',
      content: 'One of the most talented developers I\'ve worked with. Mohit brings creativity, technical skill, and a collaborative spirit to every project he touches.',
      rating: 5,
    },
  ];

  return (
    <section className="section testimonials-section" id="testimonials">
      <div className="container">
        <div className="section-header">
          <h2>Testimonials</h2>
          <div className="line"></div>
          <p className="subtitle">What people say about my work</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar">
                  {testimonial.avatar}
                </div>
                <div className="testimonial-info">
                  <h4>{testimonial.name}</h4>
                  <p className="role">{testimonial.role}</p>
                </div>
              </div>
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="star-filled" />
                ))}
              </div>
              <FaQuoteLeft className="quote-icon" />
              <p className="testimonial-content">{testimonial.content}</p>
            </div>
          ))}
        </div>

        <div className="testimonials-stats">
          <div className="stat">
            <span className="number">50+</span>
            <span className="label">Happy Clients</span>
          </div>
          <div className="stat">
            <span className="number">100+</span>
            <span className="label">Projects Delivered</span>
          </div>
          <div className="stat">
            <span className="number">5.0</span>
            <span className="label">Average Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
