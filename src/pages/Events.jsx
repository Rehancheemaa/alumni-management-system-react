import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaRegCalendarAlt, FaSearch, FaFilter } from 'react-icons/fa';
import '../styles/Events.css';

// Mock data for events
const mockEvents = [
  {
    id: 1,
    title: 'Annual Alumni Reunion 2023',
    date: '2023-11-15',
    time: '18:00',
    location: 'Grand Ballroom, University Campus',
    description: 'Join us for an evening of reconnecting with old friends and making new ones at our annual alumni reunion. Enjoy dinner, drinks, and great conversations.',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    type: 'upcoming',
    category: 'Reunion'
  },
  {
    id: 2,
    title: 'Career Networking Workshop',
    date: '2023-12-05',
    time: '14:00',
    location: 'Business School Auditorium',
    description: 'Learn valuable networking strategies and connect with industry professionals. Perfect for recent graduates and those looking to advance their careers.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    type: 'upcoming',
    category: 'Workshop'
  },
  {
    id: 3,
    title: 'Alumni Golf Tournament',
    date: '2024-03-20',
    time: '08:00',
    location: 'University Golf Club',
    description: 'Join fellow alumni for a day of golf, friendly competition, and networking. All skill levels welcome!',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe19500c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    type: 'upcoming',
    category: 'Sports'
  },
  {
    id: 4,
    title: 'Homecoming 2023',
    date: '2023-10-28',
    time: '10:00',
    location: 'University Stadium',
    description: 'Celebrate our university spirit with a full day of activities, including the homecoming game, campus tours, and class reunions.',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    type: 'past',
    category: 'Reunion'
  },
  {
    id: 5,
    title: 'Alumni Awards Gala',
    date: '2023-09-15',
    time: '19:00',
    location: 'Downtown Convention Center',
    description: 'Honoring outstanding alumni who have made significant contributions to their professions and communities.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    type: 'past',
    category: 'Awards'
  },
  {
    id: 6,
    title: 'Tech Talk: Future of AI',
    date: '2023-08-10',
    time: '16:30',
    location: 'Engineering Building, Room 101',
    description: 'Join leading experts as they discuss the latest advancements and future trends in artificial intelligence.',
    image: 'https://images.unsplash.com/photo-1535378917042-10a22c95931a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    type: 'past',
    category: 'Lecture'
  }
];

const Events = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  // Get unique categories for filter
  const categories = ['all', ...new Set(mockEvents.map(event => event.category))];

  // Filter events based on active tab, search term, and category
  const filteredEvents = mockEvents.filter(event => {
    const matchesTab = event.type === activeTab;
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    
    return matchesTab && matchesSearch && matchesCategory;
  });

  // Group events by month
  const groupEventsByMonth = (events) => {
    return events.reduce((acc, event) => {
      const date = new Date(event.date);
      const monthYear = date.toLocaleString('default', { month: 'long', year: 'numeric' });
      
      if (!acc[monthYear]) {
        acc[monthYear] = [];
      }
      
      acc[monthYear].push(event);
      return acc;
    }, {});
  };

  const groupedEvents = groupEventsByMonth(filteredEvents);

  // Format date to be more readable
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Format time to 12-hour format
  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };

  return (
    <div className="events-page">
      <div className="events-hero">
        <div className="ccontainer">
          <h1>Alumni Events</h1>
          <p>Connect with fellow alumni through our diverse range of events and activities</p>
        </div>
      </div>

      <div className="events-container">
        <div className="container">
          <div className="events-header">
            <div className="tabs">
              <button 
                className={`tab ${activeTab === 'upcoming' ? 'active' : ''}`}
                onClick={() => setActiveTab('upcoming')}
              >
                Upcoming Events
              </button>
              <button 
                className={`tab ${activeTab === 'past' ? 'active' : ''}`}
                onClick={() => setActiveTab('past')}
              >
                Past Events
              </button>
            </div>
            
            <div className="search-filter-container">
              <div className="search-bar">
                <FaSearch className="search-icon" />
                <input
                  type="text"
                  placeholder="Search events..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="filter-container">
                <button 
                  className={`filter-toggle ${selectedCategory !== 'all' ? 'active' : ''}`}
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <FaFilter />
                  {selectedCategory !== 'all' && <span className="filter-badge"></span>}
                </button>
                
                {showFilters && (
                  <div className="filter-dropdown">
                    <div className="filter-header">
                      <h4>Filter by Category</h4>
                      <button 
                        className="clear-filters"
                        onClick={() => {
                          setSelectedCategory('all');
                          setShowFilters(false);
                        }}
                      >
                        Clear
                      </button>
                    </div>
                    <div className="filter-options">
                      {categories.map((category, index) => (
                        <label key={index} className="filter-option">
                          <input
                            type="radio"
                            name="category"
                            checked={selectedCategory === category}
                            onChange={() => {
                              setSelectedCategory(category);
                              setShowFilters(false);
                            }}
                          />
                          <span className="custom-radio"></span>
                          {category.charAt(0).toUpperCase() + category.slice(1)}
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {Object.keys(groupedEvents).length > 0 ? (
            <div className="events-timeline">
              {Object.entries(groupedEvents).map(([monthYear, events]) => (
                <div key={monthYear} className="month-group">
                  <h2 className="month-header">{monthYear}</h2>
                  <div className="events-grid">
                    {events.map(event => (
                      <div key={event.id} className="event-card">
                        <div className="event-image">
                          <img src={event.image} alt={event.title} />
                          <div className="event-category">{event.category}</div>
                        </div>
                        <div className="event-content">
                          <h3>{event.title}</h3>
                          
                          <div className="event-meta">
                            <div className="meta-item">
                              <FaCalendarAlt className="meta-icon" />
                              <span>{formatDate(event.date)}</span>
                            </div>
                            <div className="meta-item">
                              <FaClock className="meta-icon" />
                              <span>{formatTime(event.time)}</span>
                            </div>
                            <div className="meta-item">
                              <FaMapMarkerAlt className="meta-icon" />
                              <span>{event.location}</span>
                            </div>
                          </div>
                          
                          <p className="event-description">
                            {event.description.length > 120 
                              ? `${event.description.substring(0, 120)}...` 
                              : event.description}
                          </p>
                          
                          <Link to={`/events/${event.id}`} className="event-link">
                            View Details <span>&rarr;</span>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-events">
              <FaRegCalendarAlt className="no-events-icon" />
              <h3>No {activeTab} events found</h3>
              <p>There are currently no {activeTab} events matching your search criteria.</p>
              {searchTerm || selectedCategory !== 'all' ? (
                <button 
                  className="clear-search-btn"
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                  }}
                >
                  Clear all filters
                </button>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Events;
