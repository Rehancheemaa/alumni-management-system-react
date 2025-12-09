import React, { useState, useEffect } from 'react';
import { FaSearch, FaMapMarkerAlt, FaBriefcase, FaFilter, FaExternalLinkAlt, FaBookmark, FaShare, FaClock } from 'react-icons/fa';
import '../styles/Jobs.css';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    jobType: '',
    experience: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  const [savedJobs, setSavedJobs] = useState(new Set());

  // Mock data - in a real app, this would come from an API
  useEffect(() => {
    const fetchJobs = async () => {
      // Simulate API call
      setTimeout(() => {
        const mockJobs = [
          {
            id: 1,
            title: 'Senior Software Engineer',
            company: 'Tech Solutions Inc.',
            location: 'San Francisco, CA (Remote)',
            type: 'Full-time',
            experience: '5+ years',
            salary: '$120,000 - $150,000',
            posted: '2 days ago',
            description: 'We are looking for an experienced software engineer to join our team. You will be responsible for developing and maintaining web applications using modern JavaScript frameworks.',
            requirements: [
              '5+ years of experience with JavaScript/TypeScript',
              'Experience with React, Node.js, and related technologies',
              'Strong problem-solving skills and attention to detail',
              'Bachelor\'s degree in Computer Science or related field'
            ]
          },
          {
            id: 2,
            title: 'UX/UI Designer',
            company: 'Creative Minds Agency',
            location: 'New York, NY',
            type: 'Full-time',
            experience: '3+ years',
            salary: '$90,000 - $120,000',
            posted: '1 week ago',
            description: 'Join our design team to create beautiful and intuitive user experiences. You will work closely with product managers and developers to bring designs to life.',
            requirements: [
              '3+ years of UX/UI design experience',
              'Proficiency in Figma, Sketch, or Adobe XD',
              'Strong portfolio showcasing your design work',
              'Experience with user research and testing'
            ]
          },
          {
            id: 3,
            title: 'Data Scientist',
            company: 'Data Insights Co.',
            location: 'Boston, MA (Hybrid)',
            type: 'Full-time',
            experience: '4+ years',
            salary: '$110,000 - $140,000',
            posted: '3 days ago',
            description: 'We are seeking a data scientist to analyze complex data and provide actionable insights. The ideal candidate will have experience with machine learning and statistical analysis.',
            requirements: [
              '4+ years of experience in data science or related field',
              'Proficiency in Python, R, or similar languages',
              'Experience with machine learning frameworks',
              'Strong analytical and problem-solving skills'
            ]
          },
          {
            id: 4,
            title: 'Marketing Manager',
            company: 'Growth Marketing Partners',
            location: 'Chicago, IL',
            type: 'Full-time',
            experience: '5+ years',
            salary: '$85,000 - $110,000',
            posted: '1 day ago',
            description: 'We are looking for a Marketing Manager to lead our marketing efforts and develop strategies to grow our brand and customer base.',
            requirements: [
              '5+ years of marketing experience',
              'Strong digital marketing skills',
              'Experience with marketing analytics and reporting',
              'Excellent communication and leadership skills'
            ]
          },
          {
            id: 5,
            title: 'DevOps Engineer',
            company: 'CloudScale Technologies',
            location: 'Remote',
            type: 'Full-time',
            experience: '4+ years',
            salary: '$130,000 - $160,000',
            posted: '5 days ago',
            description: 'Join our DevOps team to build and maintain our cloud infrastructure and CI/CD pipelines. Help us scale our systems and improve deployment processes.',
            requirements: [
              '4+ years of DevOps experience',
              'Experience with AWS, Docker, and Kubernetes',
              'CI/CD pipeline development',
              'Strong scripting skills (Bash, Python, etc.)'
            ]
          },
          {
            id: 6,
            title: 'Product Manager',
            company: 'InnovateX',
            location: 'Seattle, WA',
            type: 'Full-time',
            experience: '6+ years',
            salary: '$140,000 - $180,000',
            posted: '1 week ago',
            description: 'We are looking for an experienced Product Manager to lead product development from conception to launch. You will work with cross-functional teams to deliver exceptional products.',
            requirements: [
              '6+ years of product management experience',
              'Proven track record of successful product launches',
              'Strong analytical and problem-solving skills',
              'Excellent communication and leadership abilities'
            ]
          }
        ];
        setJobs(mockJobs);
        setLoading(false);
      }, 1000);
    };

    fetchJobs();
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({
      ...filters,
      [name]: value
    });
  };

  const toggleSaveJob = (jobId) => {
    const newSavedJobs = new Set(savedJobs);
    if (newSavedJobs.has(jobId)) {
      newSavedJobs.delete(jobId);
    } else {
      newSavedJobs.add(jobId);
    }
    setSavedJobs(newSavedJobs);
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                         job.company.toLowerCase().includes(filters.search.toLowerCase()) ||
                         job.description.toLowerCase().includes(filters.search.toLowerCase());
    
    const matchesLocation = !filters.location || 
                          job.location.toLowerCase().includes(filters.location.toLowerCase());
    
    const matchesJobType = !filters.jobType || 
                          job.type.toLowerCase() === filters.jobType.toLowerCase();
    
    const matchesExperience = !filters.experience || 
                            job.experience.includes(filters.experience);

    return matchesSearch && matchesLocation && matchesJobType && matchesExperience;
  });

  const jobTypes = [...new Set(jobs.map(job => job.type))];
  const experienceLevels = ['Entry Level', '1+ years', '2+ years', '3+ years', '5+ years', '8+ years'];

  return (
    <div className="jobs-page">
      <div className="jobs-hero">
        <div className="ccontainer">
          <h1>Find Your Next Opportunity</h1>
          <p>Browse through our latest job openings and take the next step in your career</p>
        </div>
      </div>

      <div className="container">
        <div className="jobs-container">
          {/* Filters and Search */}
          <div className="jobs-filters">
            <div className="search-container">
              <div className="search-bar">
                <FaSearch className="search-icon" />
                <input
                  type="text"
                  placeholder="Search by job title, company, or keywords"
                  name="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                />
              </div>
              <button 
                className="filter-toggle" 
                onClick={() => setShowFilters(!showFilters)}
              >
                <FaFilter /> Filters
              </button>
            </div>

            {showFilters && (
              <div className="filter-options">
                <div className="filter-group">
                  <label>Location</label>
                  <div className="input-with-icon">
                    <FaMapMarkerAlt className="input-icon" />
                    <input
                      type="text"
                      placeholder="City, state, or remote"
                      name="location"
                      value={filters.location}
                      onChange={handleFilterChange}
                    />
                  </div>
                </div>

                <div className="filter-group">
                  <label>Job Type</label>
                  <select
                    name="jobType"
                    value={filters.jobType}
                    onChange={handleFilterChange}
                  >
                    <option value="">All Job Types</option>
                    {jobTypes.map((type, index) => (
                      <option key={index} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  <label>Experience Level</label>
                  <select
                    name="experience"
                    value={filters.experience}
                    onChange={handleFilterChange}
                  >
                    <option value="">All Experience Levels</option>
                    {experienceLevels.map((level, index) => (
                      <option key={index} value={level}>{level}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Job Listings */}
          <div className="job-listings">
            {loading ? (
              <div className="loading">Loading jobs...</div>
            ) : filteredJobs.length > 0 ? (
              filteredJobs.map(job => (
                <div key={job.id} className="job-card">
                  <div className="job-header">
                    <div className="job-title">
                      <h3>{job.title}</h3>
                      <span className="company">{job.company}</span>
                    </div>
                    <div className="job-actions">
                      <button 
                        className={`icon-button ${savedJobs.has(job.id) ? 'saved' : ''}`}
                        onClick={() => toggleSaveJob(job.id)}
                        aria-label={savedJobs.has(job.id) ? 'Unsave job' : 'Save job'}
                      >
                        <FaBookmark />
                      </button>
                      <button className="icon-button" aria-label="Share job">
                        <FaShare />
                      </button>
                    </div>
                  </div>

                  <div className="job-meta">
                    <span className="job-location">
                      <FaMapMarkerAlt /> {job.location}
                    </span>
                    <span className="job-type">
                      <FaBriefcase /> {job.type}
                    </span>
                    <span className="job-experience">
                      <FaClock /> {job.experience}
                    </span>
                    <span className="job-salary">{job.salary}</span>
                  </div>

                  <div className="job-description">
                    <p>{job.description}</p>
                    <div className="job-requirements">
                      <h4>Requirements:</h4>
                      <ul>
                        {job.requirements.map((req, index) => (
                          <li key={index}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="job-footer">
                    <span className="job-posted">Posted {job.posted}</span>
                    <a 
                      href={`/apply/${job.id}`} 
                      className="btn btn-primary"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Apply Now <FaExternalLinkAlt className="external-icon" />
                    </a>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-results">
                <h3>No jobs found matching your criteria</h3>
                <p>Try adjusting your search or filters to find more jobs.</p>
                <button 
                  className="btn btn-outline"
                  onClick={() => setFilters({
                    search: '',
                    location: '',
                    jobType: '',
                    experience: ''
                  })}
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Job Alerts CTA */}
      <div className="job-alerts-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Get Job Alerts</h2>
            <p>Sign up to receive email alerts when new jobs matching your criteria are posted.</p>
            <form className="job-alert-form">
              <input type="email" placeholder="Enter your email address" required />
              <button type="submit" className="btn btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;