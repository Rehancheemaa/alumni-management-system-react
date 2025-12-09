import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaUserGraduate, 
  FaCalendarAlt, 
  FaNewspaper, 
  FaBriefcase, 
  FaHandHoldingHeart, 
  FaComments,
  FaArrowUp
} from 'react-icons/fa';
import '../styles/Home.css';

const Home = () => {
  const sectionsRef = useRef([]);
  const backToTopRef = useRef(null);

  useEffect(() => {
    // Intersection Observer for section animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    // Observe all sections
    sectionsRef.current.forEach(section => {
      if (section) observer.observe(section);
    });

    // Back to top button visibility
    const handleScroll = () => {
      if (window.pageYOffset > 300) {
        backToTopRef.current?.classList.add('visible');
      } else {
        backToTopRef.current?.classList.remove('visible');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      sectionsRef.current.forEach(section => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero" ref={el => sectionsRef.current[0] = el}>
        <div className="hero-content">
          <h1>Welcome to Our Alumni Network</h1>
          <p>Connecting graduates, fostering relationships, and creating opportunities</p>
          <div className="cta-buttons">
            {/* <Link to="/register" className="btn btn-primary">Join Now</Link> */}
            <Link to="/alumni-directory" className="btn btn-secondary">Find Alumni</Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" ref={el => sectionsRef.current[1] = el}>
        <h2>Why Join Our Alumni Network?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <FaUserGraduate className="feature-icon" />
            <h3>Connect</h3>
            <p>Reconnect with old classmates and expand your professional network.</p>
          </div>
          <div className="feature-card">
            <FaBriefcase className="feature-icon" />
            <h3>Career Opportunities</h3>
            <p>Find job postings and career development resources.</p>
          </div>
          <div className="feature-card">
            <FaCalendarAlt className="feature-icon" />
            <h3>Events</h3>
            <p>Stay updated on upcoming alumni events and reunions.</p>
          </div>
          <div className="feature-card">
            <FaNewspaper className="feature-icon" />
            <h3>News</h3>
            <p>Get the latest updates from your alma mater.</p>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="statistics" ref={el => sectionsRef.current[2] = el}>
        <h2>Our Impact</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>5,000+</h3>
            <p>Registered Alumni</p>
          </div>
          <div className="stat-card">
            <h3>120+</h3>
            <p>Career Opportunities Shared</p>
          </div>
          <div className="stat-card">
            <h3>50+</h3>
            <p>Annual Events Organized</p>
          </div>
          <div className="stat-card">
            <h3>30+</h3>
            <p>Countries Represented</p>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="upcoming-events" ref={el => sectionsRef.current[3] = el}>
        <h2>Upcoming Events</h2>
        <div className="events-grid">
          {[
            { month: 'OCT', day: '25', title: 'Annual Alumni Meet 2023', desc: 'Join us for a night of networking and celebration.', link: '/events/1' },
            { month: 'NOV', day: '10', title: 'Career Networking Webinar', desc: 'Enhance your career skills with guidance from industry experts.', link: '/events/2' },
            { month: 'DEC', day: '05', title: 'Holiday Alumni Gathering', desc: 'Celebrate the festive season with fellow alumni.', link: '/events/3' }
          ].map((event, idx) => (
            <div className="event-card" key={idx}>
              <div className="event-date">
                <span className="month">{event.month}</span>
                <span className="day">{event.day}</span>
              </div>
              <div className="event-details">
                <h3>{event.title}</h3>
                <p>{event.desc}</p>
                <Link to={event.link} className="btn btn-link">Learn More</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Alumni Stories / Blog */}
      <section className="blog" ref={el => sectionsRef.current[5] = el}>
        <h2>Alumni Stories</h2>
        <div className="blog-grid">
          {[
            { 
              // title: 'How Jane Smith Built Her Startup', 
              desc: 'Learn how Jane leveraged the alumni network to grow her business...',
              // image: 'https://source.unsplash.com/random/600x400/?portrait,business',
              link: '/blog/1' 
            },
            { 
              // title: 'Networking Tips from Successful Alumni', 
              desc: 'Top strategies to expand your professional connections...',
              // image: 'https://source.unsplash.com/random/600x400/?meeting',
              link: '/blog/2' 
            },
            { 
              // title: 'From Classroom to Career', 
              desc: 'Stories of alumni navigating their first jobs successfully.',
              // image: 'https://source.unsplash.com/random/600x400/?office',
              link: '/blog/3' 
            }
          ].map((story, idx) => (
            <div className="blog-card" key={idx}>
              <img src={story.image} alt={story.title} />
              <div className="blog-content">
                <h3>{story.title}</h3>
                <p>{story.desc}</p>
                <Link to={story.link} className="btn btn-link">Read More</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials" ref={el => sectionsRef.current[6] = el}>
        <h2 >What Our Alumni Say</h2>
        <div className="testimonial-slider">
          {[
            { 
              text: 'The alumni network helped me find my dream job and connect with amazing professionals in my field.', 
              name: 'John Doe', 
              class: '2015', 
              role: 'Software Engineer',
              avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
            },
            { 
              text: 'I found my mentor through this network who guided me to land my first management role.', 
              name: 'Sara Khan', 
              class: '2018', 
              role: 'Project Manager',
              avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
            },
            { 
              text: 'Attending alumni events helped me expand my network internationally.', 
              name: 'Ali Raza', 
              class: '2012', 
              role: 'Entrepreneur',
              avatar: 'https://randomuser.me/api/portraits/men/75.jpg'
            }
          ].map((testimonial, idx) => (
            <div className="testimonial" key={idx}>
              <p>"{testimonial.text}"</p>
              <div className="testimonial-author">
                <img src={testimonial.avatar} alt={testimonial.name} />
                <div>
                  <h4>{testimonial.name}</h4>
                  <p>Class of {testimonial.class}, {testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      {/* <section className="cta-banner" ref={el => sectionsRef.current[7] = el}>
        <h2>Stay Connected</h2>
        <p>Sign up for our newsletter to get the latest alumni news and events.</p>
        <Link to="/subscribe" className="btn btn-primary">Subscribe Now</Link>
      </section> */}

      {/* Partners Section */}
      {/* <section className="partners" ref={el => sectionsRef.current[8] = el}>
        <h2>Our Partners</h2>
        <div className="partners-logos">
          {[
            'https://via.placeholder.com/150x60?text=Company+1',
            'https://via.placeholder.com/150x60?text=Company+2',
            'https://via.placeholder.com/150x60?text=Company+3',
            'https://via.placeholder.com/150x60?text=Company+4'
          ].map((logo, idx) => (
            <img key={idx} src={logo} alt={`Partner ${idx + 1}`} />
          ))}
        </div>
      </section> */}

      {/* Back to Top Button */}
      <button 
        ref={backToTopRef} 
        className="back-to-top" 
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <FaArrowUp />
      </button>
    </div>
  );
};

export default Home;