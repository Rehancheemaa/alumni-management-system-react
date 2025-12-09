import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  FaEnvelope, 
  FaLinkedin, 
  FaTwitter, 
  FaGlobe, 
  FaMapMarkerAlt, 
  FaBriefcase, 
  FaGraduationCap, 
  FaBuilding, 
  FaPhone, 
  FaCalendarAlt,
  FaEdit,
  FaChevronLeft
} from 'react-icons/fa';
import '../styles/AlumniProfile.css';

// Mock data - in a real app, this would come from an API
const mockAlumni = {
  id: 1,
  name: 'John Smith',
  graduationYear: 2018,
  degree: 'BSc Computer Science',
  major: 'Software Engineering',
  currentPosition: 'Senior Software Engineer',
  company: 'Tech Corp Inc.',
  location: 'San Francisco, CA',
  email: 'john.smith@example.com',
  phone: '+1 (555) 123-4567',
  linkedin: 'linkedin.com/in/johnsmith',
  twitter: 'twitter.com/johnsmith',
  website: 'johnsmith.dev',
  bio: 'Passionate software engineer with 5+ years of experience in building scalable web applications. Specialized in JavaScript, React, and Node.js. Love contributing to open source and mentoring junior developers in my free time.',
  experience: [
    {
      id: 1,
      role: 'Senior Software Engineer',
      company: 'Tech Corp Inc.',
      duration: '2021 - Present',
      description: 'Leading a team of developers to build and maintain high-traffic web applications. Technologies used: React, Node.js, GraphQL, AWS.'
    },
    {
      id: 2,
      role: 'Software Engineer',
      company: 'Digital Solutions',
      duration: '2018 - 2021',
      description: 'Developed and maintained multiple client projects. Collaborated with cross-functional teams to deliver high-quality software solutions.'
    }
  ],
  education: [
    {
      id: 1,
      degree: 'BSc Computer Science',
      university: 'University of Technology',
      year: '2014 - 2018',
      description: 'Graduated with Honors. President of the Computer Science Club.'
    }
  ],
  skills: [
    { name: 'JavaScript', level: 90 },
    { name: 'React', level: 85 },
    { name: 'Node.js', level: 80 },
    { name: 'Python', level: 75 },
    { name: 'AWS', level: 70 },
    { name: 'Docker', level: 65 }
  ]
};

const AlumniProfile = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [alumnus, setAlumnus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('about');
  
  // In a real app, you would fetch the alumni data based on the ID
  useEffect(() => {
    // Simulate API call
    setAlumnus(mockAlumni);
  }, [id]);

  if (!alumnus) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="alumni-profile">
      <div className="profile-header">
        <div className="container">
          <Link to={`/alumni-directory`} className="back-link">
            <FaChevronLeft /> Back to Directory
          </Link>
          
          <div className="profile-header-content">
            <div className="profile-avatar">
              <div className="avatar-placeholder">
                {alumnus.name.split(' ').map(n => n[0]).join('')}
              </div>
            </div>
            
            <div className="profile-info">
              <h1>{alumnus.name}</h1>
              <p className="title">
                <FaBriefcase className="icon" />
                {alumnus.currentPosition} at {alumnus.company}
              </p>
              <p className="education">
                <FaGraduationCap className="icon" />
                {alumnus.degree}, {alumnus.graduationYear}
              </p>
              <p className="location">
                <FaMapMarkerAlt className="icon" />
                {alumnus.location}
              </p>
              
              <div className="social-links">
                {alumnus.email && (
                  <a href={`mailto:${alumnus.email}`} className="social-link" title="Email">
                    <FaEnvelope />
                  </a>
                )}
                {alumnus.linkedin && (
                  <a 
                    href={`https://${alumnus.linkedin}`} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="social-link" 
                    title="LinkedIn"
                  >
                    <FaLinkedin />
                  </a>
                )}
                {alumnus.twitter && (
                  <a 
                    href={`https://${alumnus.twitter}`} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="social-link" 
                    title="Twitter"
                  >
                    <FaTwitter />
                  </a>
                )}
                {alumnus.website && (
                  <a 
                    href={`https://${alumnus.website}`} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="social-link" 
                    title="Website"
                  >
                    <FaGlobe />
                  </a>
                )}
              </div>
              
              <button 
                className="edit-profile-btn"
                onClick={() => navigate('/edit-profile')}
              >
                <FaEdit /> Edit Profile
              </button>
            </div>
          </div>
          
          <div className="profile-tabs">
            <button 
              className={`tab ${activeTab === 'about' ? 'active' : ''}`}
              onClick={() => setActiveTab('about')}
            >
              About
            </button>
            <button 
              className={`tab ${activeTab === 'experience' ? 'active' : ''}`}
              onClick={() => setActiveTab('experience')}
            >
              Experience
            </button>
            <button 
              className={`tab ${activeTab === 'education' ? 'active' : ''}`}
              onClick={() => setActiveTab('education')}
            >
              Education
            </button>
            <button 
              className={`tab ${activeTab === 'skills' ? 'active' : ''}`}
              onClick={() => setActiveTab('skills')}
            >
              Skills
            </button>
          </div>
        </div>
      </div>
      
      <div className="profile-content">
        <div className="container">
          {activeTab === 'about' && (
            <div className="tab-content">
              <h2>About</h2>
              <p className="bio">{alumnus.bio}</p>
              
              <div className="info-grid">
                <div className="info-item">
                  <div className="info-label">Email</div>
                  <div className="info-value">
                    <a href={`mailto:${alumnus.email}`}>{alumnus.email}</a>
                  </div>
                </div>
                
                {alumnus.phone && (
                  <div className="info-item">
                    <div className="info-label">Phone</div>
                    <div className="info-value">
                      <a href={`tel:${alumnus.phone.replace(/\D/g, '')}`}>
                        {alumnus.phone}
                      </a>
                    </div>
                  </div>
                )}
                
                <div className="info-item">
                  <div className="info-label">Location</div>
                  <div className="info-value">
                    <FaMapMarkerAlt className="inline-icon" /> {alumnus.location}
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="info-label">Graduation Year</div>
                  <div className="info-value">
                    <FaCalendarAlt className="inline-icon" /> {alumnus.graduationYear}
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="info-label">Degree</div>
                  <div className="info-value">{alumnus.degree}</div>
                </div>
                
                {alumnus.major && (
                  <div className="info-item">
                    <div className="info-label">Major</div>
                    <div className="info-value">{alumnus.major}</div>
                  </div>
                )}
              </div>
            </div>
          )}
          
          {activeTab === 'experience' && (
            <div className="tab-content">
              <h2>Work Experience</h2>
              
              <div className="timeline">
                {alumnus.experience.map(exp => (
                  <div key={exp.id} className="timeline-item">
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <h3>{exp.role}</h3>
                      <div className="timeline-company">
                        <FaBuilding className="inline-icon" /> {exp.company}
                      </div>
                      <div className="timeline-duration">
                        <FaCalendarAlt className="inline-icon" /> {exp.duration}
                      </div>
                      <p className="timeline-description">{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {activeTab === 'education' && (
            <div className="tab-content">
              <h2>Education</h2>
              
              <div className="timeline">
                {alumnus.education.map(edu => (
                  <div key={edu.id} className="timeline-item">
                    <div className="timeline-marker education"></div>
                    <div className="timeline-content">
                      <h3>{edu.degree}</h3>
                      <div className="timeline-company">
                        <FaGraduationCap className="inline-icon" /> {edu.university}
                      </div>
                      <div className="timeline-duration">
                        <FaCalendarAlt className="inline-icon" /> {edu.year}
                      </div>
                      {edu.description && (
                        <p className="timeline-description">{edu.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {activeTab === 'skills' && (
            <div className="tab-content">
              <h2>Skills & Expertise</h2>
              
              <div className="skills-container">
                {alumnus.skills.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AlumniProfile;