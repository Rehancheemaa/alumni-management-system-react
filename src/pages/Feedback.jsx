import React, { useState } from 'react';
import { FaPaperPlane, FaStar, FaCheckCircle } from 'react-icons/fa';
import '../styles/Feedback.css';

const Feedback = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 0,
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [hover, setHover] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRating = (rating) => {
    setFormData(prev => ({
      ...prev,
      rating
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    // Reset form after submission
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        rating: 0,
        subject: '',
        message: '',
      });
      setSubmitted(false);
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="feedback-container">
        <div className="submission-success">
          <FaCheckCircle className="success-icon" />
          <h2>Thank You for Your Feedback!</h2>
          <p>We appreciate you taking the time to share your thoughts with us.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="feedback-container">
      <div className="feedback-header">
        <h1>Share Your Feedback</h1>
        <p>We'd love to hear your thoughts, suggestions, or concerns.</p>
      </div>
      
      <form className="feedback-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Your Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="John Doe"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="you@example.com"
          />
        </div>
        
        <div className="form-group">
          <label>Your Rating</label>
          <div className="rating-stars">
            {[...Array(5)].map((_, index) => {
              const ratingValue = index + 1;
              return (
                <FaStar
                  key={ratingValue}
                  className="star"
                  color={ratingValue <= (hover || formData.rating) ? "#ffc107" : "#e4e5e9"}
                  onMouseEnter={() => setHover(ratingValue)}
                  onMouseLeave={() => setHover(0)}
                  onClick={() => handleRating(ratingValue)}
                  size={28}
                />
              );
            })}
          </div>
        </div>
        
        <div className="form-group">
          <label htmlFor="subject">Subject *</label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            placeholder="Briefly describe your feedback"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="message">Your Message *</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="6"
            placeholder="Please provide details about your experience..."
          ></textarea>
        </div>
        
        <button type="submit" className="submit-btn">
          <FaPaperPlane className="submit-icon" />
          Send Feedback
        </button>
      </form>
    </div>
  );
};

export default Feedback;