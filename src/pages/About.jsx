import React from 'react';
import { FaUniversity, FaUsers, FaHandshake, FaChartLine } from 'react-icons/fa';
import '../styles/About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1>About Our Alumni Network</h1>
          <p>Connecting past, present, and future generations of our university community</p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Mission</h2>
            <div className="divider"></div>
          </div>
          <div className="mission-content">
            <p>
              Our mission is to foster a lifelong connection between the university and its alumni, 
              creating opportunities for engagement, professional development, and meaningful 
              contributions to our community and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="history-section">
        <div className="container">
          <div className="section-header">
            <h2>Our History</h2>
            <div className="divider"></div>
          </div>
          <div className="history-content">
            <div className="history-text">
              <p>
                Established in 1995, our Alumni Association has been serving graduates for over 25 years. 
                What began as a small group of dedicated alumni has grown into a vibrant network of 
                thousands of members across the globe.
              </p>
              <p>
                Over the years, we've celebrated countless achievements, supported students through 
                scholarships, and built a community that spans generations of graduates.
              </p>
            </div>
            <div className="history-image">
              <div className="image-placeholder">
                <FaUniversity className="history-icon" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <FaUsers className="stat-icon" />
              <div className="stat-number">25,000+</div>
              <div className="stat-label">Alumni Network</div>
            </div>
            <div className="stat-card">
              <FaUniversity className="stat-icon" />
              <div className="stat-number">50+</div>
              <div className="stat-label">Countries Worldwide</div>
            </div>
            <div className="stat-card">
              <FaHandshake className="stat-icon" />
              <div className="stat-number">1,200+</div>
              <div className="stat-label">Mentorship Matches</div>
            </div>
            <div className="stat-card">
              <FaChartLine className="stat-icon" />
              <div className="stat-number">95%</div>
              <div className="stat-label">Career Growth</div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="team-section">
        <div className="container">
          <div className="section-header">
            <h2>Leadership Team</h2>
            <div className="divider"></div>
            <p>Meet the dedicated individuals leading our alumni association</p>
          </div>
          <div className="team-grid">
            {[1, 2, 3, 4].map((member) => (
              <div className="team-card" key={member}>
                <div className="team-image">
                  <div className="image-placeholder">
                    <FaUsers className="team-icon" />
                  </div>
                </div>
                <h3>Team Member {member}</h3>
                <p className="position">Position Title</p>
                <p className="bio">
                  Brief bio or description of the team member's role and contributions to the alumni association.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Join Our Growing Community</h2>
          <p>Become part of our network and stay connected with your alma mater</p>
          <div className="cta-buttons">
            <button className="btn btn-primary">Register Now</button>
            <button className="btn btn-outline">Contact Us</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;