import React, { useState, useEffect } from 'react';
import { FaSearch, FaFilter, FaUserGraduate, FaMapMarkerAlt, FaBriefcase, FaEnvelope, FaLinkedin, FaUser, FaEdit } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/AlumniDirectory.css';

const AlumniDirectory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    graduationYear: '',
    degree: '',
    location: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  const [alumni, setAlumni] = useState([]);
  const navigate = useNavigate();
  
  // Load alumni data from localStorage
  useEffect(() => {
    const savedAlumni = JSON.parse(localStorage.getItem('alumniData') || '[]');
    setAlumni(savedAlumni);
  }, []);

  // Function to handle profile edit
  const handleEditProfile = (id, e) => {
    e.preventDefault();
    navigate(`/edit-profile/${id}`);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      graduationYear: '',
      degree: '',
      location: ''
    });
  };

  // Get unique values for filters
  const graduationYears = [...new Set(alumni.map(a => a.graduationYear))].sort((a, b) => b - a).filter(Boolean);
  const degrees = [...new Set(alumni.map(a => a.degree))].filter(Boolean);
  const locations = [...new Set(alumni.map(a => a.address))].filter(Boolean);

  // Filter alumni based on search term and filters
  const filteredAlumni = alumni.filter(alumnus => {
    if (!alumnus) return false;
    
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = 
      (alumnus.firstName + ' ' + alumnus.lastName).toLowerCase().includes(searchLower) ||
      (alumnus.position && alumnus.position.toLowerCase().includes(searchLower)) ||
      (alumnus.company && alumnus.company.toLowerCase().includes(searchLower)) ||
      (alumnus.major && alumnus.major.toLowerCase().includes(searchLower));
    
    const matchesFilters = 
      (!filters.graduationYear || (alumnus.graduationYear && alumnus.graduationYear.toString() === filters.graduationYear)) &&
      (!filters.degree || (alumnus.degree && alumnus.degree === filters.degree)) &&
      (!filters.location || (alumnus.address && alumnus.address.includes(filters.location)));
    
    return matchesSearch && matchesFilters;
  });

  return (
    <div className="alumni-directory">
      <div className="directory-header">
        <h1>Alumni Directory</h1>
        <p>Connect with fellow alumni from around the world</p>
      </div>
      
      <div className="search-container">
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by name, position, company, or skills..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
          <button 
            className={`filter-toggle ${Object.values(filters).some(f => f) ? 'active' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <FaFilter />
            {Object.values(filters).some(f => f) && <span className="filter-badge"></span>}
          </button>
        </div>
        
        {showFilters && (
          <div className="filters-panel">
            <div className="filter-group">
              <label>Graduation Year</label>
              <select 
                name="graduationYear" 
                value={filters.graduationYear}
                onChange={handleFilterChange}
              >
                <option value="">Any Year</option>
                {graduationYears.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
            
            <div className="filter-group">
              <label>Degree</label>
              <select 
                name="degree" 
                value={filters.degree}
                onChange={handleFilterChange}
              >
                <option value="">Any Degree</option>
                {degrees.map((degree, index) => (
                  <option key={index} value={degree}>{degree}</option>
                ))}
              </select>
            </div>
            
            <div className="filter-group">
              <label>Location</label>
              <select 
                name="location" 
                value={filters.location}
                onChange={handleFilterChange}
              >
                <option value="">Any Location</option>
                {locations.map((location, index) => (
                  <option key={index} value={location}>{location}</option>
                ))}
              </select>
            </div>
            
            <button className="clear-filters" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        )}
      </div>
      
      <div className="alumni-count">
        {filteredAlumni.length} {filteredAlumni.length === 1 ? 'alumnus' : 'alumni'} found
      </div>
      
      <div className="alumni-grid">
        {filteredAlumni.length > 0 ? (
          filteredAlumni.map(alumnus => (
            <div key={alumnus.id} className="alumni-card">
              <div className="alumni-avatar">
                {alumnus.profileImage ? (
                  <img src={alumnus.profileImage} alt={`${alumnus.firstName} ${alumnus.lastName}`} />
                ) : (
                  <div className="avatar-placeholder">
                    <FaUserGraduate />
                  </div>
                )}
                <button 
                  className="edit-profile-btn"
                  onClick={(e) => handleEditProfile(alumnus.id, e)}
                  title="Edit Profile"
                >
                  <FaEdit />
                </button>
              </div>
              
              <div className="alumni-info">
                <h3>{alumnus.firstName} {alumnus.lastName}</h3>
                <p className="graduation">
                  <FaUserGraduate className="info-icon" />
                  {alumnus.degree} • {alumnus.graduationYear}
                </p>
                {alumnus.position && alumnus.company && (
                  <p className="position">
                    <FaBriefcase className="info-icon" />
                    {alumnus.position} at {alumnus.company}
                  </p>
                )}
                {alumnus.address && (
                  <p className="location">
                    <FaMapMarkerAlt className="info-icon" />
                    {alumnus.address}
                  </p>
                )}
                
                {alumnus.major && (
                  <div className="skills">
                    <span className="skill-tag">{alumnus.major}</span>
                    {alumnus.industry && <span className="skill-tag">{alumnus.industry}</span>}
                  </div>
                )}
                
                <div className="contact-actions">
                  <a href={`mailto:${alumnus.email}`} className="contact-btn" title="Email">
                    <FaEnvelope />
                  </a>
                  {alumnus.linkedin && (
                    <a 
                      href={alumnus.linkedin.startsWith('http') ? alumnus.linkedin : `https://${alumnus.linkedin}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="contact-btn linkedin"
                      title="LinkedIn"
                    >
                      <FaLinkedin />
                    </a>
                  )}
                  <Link to={`/alumni/${alumnus.id}`} className="view-profile-btn">
                    View Profile
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <h3>No alumni found matching your search criteria</h3>
            <p>Try adjusting your search or filters to find what you're looking for.</p>
            {searchTerm || Object.values(filters).some(f => f) && (
              <button onClick={clearFilters} className="clear-search-btn">
                Clear all filters
              </button>
            )}
            {alumni.length === 0 && (
              <div className="no-alumni-message">
                <p>No alumni profiles found. Be the first to create your profile!</p>
                <Link to="/edit-profile" className="create-profile-btn">
                  Create Your Profile
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
      
      {filteredAlumni.length > 0 && (
        <div className="pagination">
          <button className="pagination-btn" disabled>Previous</button>
          <span className="page-info">Page 1 of 1</span>
          <button className="pagination-btn" disabled>Next</button>
        </div>
      )}
    </div>
  );
};

export default AlumniDirectory;