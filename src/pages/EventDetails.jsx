import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaUserFriends, FaArrowLeft, FaRegCalendarAlt, FaExternalLinkAlt } from 'react-icons/fa';
import '../styles/EventDetails.css';

const EventDetails = () => {
  const { id } = useParams();
  
  // Mock data - in a real app, this would come from an API
  const event = {
    id: id,
    title: "Annual Alumni Meetup 2023",
    date: "2023-11-15T18:00:00",
    endDate: "2023-11-15T22:00:00",
    location: "Grand Ballroom, University Campus",
    description: "Join us for our biggest alumni event of the year! Network with fellow alumni, enjoy great food and drinks, and hear from special guest speakers. This year's theme is 'Building Bridges: Connecting Past, Present, and Future'.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    category: "Networking",
    capacity: 200,
    registered: 147,
    price: 25.00,
    organizer: "Alumni Relations Office",
    contactEmail: "events@alumni.edu",
    website: "https://alumni.edu/events/annual-meetup-2023",
    tags: ["networking", "social", "dinner", "keynote"]
  };

  const formatDate = (dateString) => {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="event-details-page">
      <div className="event-details-container">
        <Link to="/events" className="back-link">
          <FaArrowLeft /> Back to Events
        </Link>
        
        <div className="event-header">
          <div className="event-image">
            <img src={event.image} alt={event.title} />
            <span className="event-category">{event.category}</span>
          </div>
          
          <div className="event-meta">
            <h1>{event.title}</h1>
            
            <div className="meta-item">
              <FaCalendarAlt className="meta-icon" />
              <div>
                <div className="meta-label">Date & Time</div>
                <div className="meta-value">
                  {formatDate(event.date)} - {formatTime(event.endDate)}
                </div>
              </div>
            </div>
            
            <div className="meta-item">
              <FaMapMarkerAlt className="meta-icon" />
              <div>
                <div className="meta-label">Location</div>
                <div className="meta-value">{event.location}</div>
              </div>
            </div>
            
            <div className="meta-item">
              <FaUserFriends className="meta-icon" />
              <div>
                <div className="meta-label">Attendees</div>
                <div className="meta-value">
                  {event.registered} of {event.capacity} registered
                  <div className="capacity-bar">
                    <div 
                      className="capacity-fill" 
                      style={{ width: `${(event.registered / event.capacity) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="event-actions">
              <button className="btn btn-primary">Register Now (${event.price})</button>
              <a 
                href={event.website} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-outline"
              >
                Event Website <FaExternalLinkAlt className="external-icon" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="event-content">
          <div className="event-description">
            <h2>About This Event</h2>
            <p>{event.description}</p>
            
            <h3>Event Schedule</h3>
            <div className="schedule">
              <div className="schedule-item">
                <div className="schedule-time">6:00 PM - 6:30 PM</div>
                <div className="schedule-details">
                  <div className="schedule-title">Registration & Welcome Drinks</div>
                  <div className="schedule-location">Lobby</div>
                </div>
              </div>
              <div className="schedule-item">
                <div className="schedule-time">6:30 PM - 7:30 PM</div>
                <div className="schedule-details">
                  <div className="schedule-title">Networking Session</div>
                  <div className="schedule-location">Main Hall</div>
                </div>
              </div>
              <div className="schedule-item">
                <div className="schedule-time">7:30 PM - 9:00 PM</div>
                <div className="schedule-details">
                  <div className="schedule-title">Dinner & Keynote Speech</div>
                  <div className="schedule-location">Dining Area</div>
                </div>
              </div>
              <div className="schedule-item">
                <div className="schedule-time">9:00 PM - 10:00 PM</div>
                <div className="schedule-details">
                  <div className="schedule-title">Closing Remarks & Networking</div>
                  <div className="schedule-location">Main Hall</div>
                </div>
              </div>
            </div>
            
            <h3>Event Tags</h3>
            <div className="event-tags">
              {event.tags.map((tag, index) => (
                <span key={index} className="tag">{tag}</span>
              ))}
            </div>
          </div>
          
          <div className="event-sidebar">
            <div className="sidebar-card">
              <h3>Organizer</h3>
              <p>{event.organizer}</p>
              <a href={`mailto:${event.contactEmail}`} className="contact-link">
                {event.contactEmail}
              </a>
            </div>
            
            <div className="sidebar-card">
              <h3>Share This Event</h3>
              <div className="social-share">
                <button className="social-btn facebook">Facebook</button>
                <button className="social-btn twitter">Twitter</button>
                <button className="social-btn linkedin">LinkedIn</button>
                <button className="social-btn email">Email</button>
              </div>
            </div>
            
            <div className="sidebar-card">
              <h3>Location</h3>
              <div className="map-container">
                <div className="map-placeholder">
                  {/* In a real app, this would be a map component */}
                  <p>Map would be displayed here</p>
                </div>
                <a 
                  href={`https://maps.google.com/?q=${encodeURIComponent(event.location)}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="map-link"
                >
                  View on Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;