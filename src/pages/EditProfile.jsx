import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaBriefcase, FaGraduationCap, FaCalendarAlt, FaCamera, FaCheck } from 'react-icons/fa';
import '../styles/EditProfile.css';

const EditProfile = () => {
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [profileImage, setProfileImage] = useState('https://randomuser.me/api/portraits/men/32.jpg');
  const [formData, setFormData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '(555) 123-4567',
    graduationYear: '2015',
    degree: 'Bachelor of Science in Computer Science',
    major: 'Computer Science',
    company: 'Tech Solutions Inc.',
    position: 'Senior Software Engineer',
    industry: 'Information Technology',
    bio: 'Passionate software engineer with 8+ years of experience in web development and cloud computing. Love to mentor students and give back to the community.',
    address: '123 Main St, Anytown, CA 12345',
    linkedin: 'linkedin.com/in/johndoe',
    twitter: '@johndoe'
  });

  const [formErrors, setFormErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.firstName.trim()) errors.firstName = 'First name is required';
    if (!formData.lastName.trim()) errors.lastName = 'Last name is required';
    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!formData.graduationYear) errors.graduationYear = 'Graduation year is required';
    if (!formData.degree) errors.degree = 'Degree is required';
    if (!formData.major) errors.major = 'Major is required';
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length === 0) {
      setIsSaving(true);
      
      // Get existing alumni data or initialize empty array
      const existingAlumni = JSON.parse(localStorage.getItem('alumniData') || '[]');
      
      // Create or update alumni profile
      const updatedAlumni = {
        id: Date.now().toString(), // Generate unique ID
        ...formData,
        profileImage: profileImage
      };
      
      // Check if this alumni already exists
      const existingIndex = existingAlumni.findIndex(a => a.email === formData.email);
      
      if (existingIndex >= 0) {
        // Update existing
        existingAlumni[existingIndex] = updatedAlumni;
      } else {
        // Add new
        existingAlumni.push(updatedAlumni);
      }
      
      // Save to localStorage
      localStorage.setItem('alumniData', JSON.stringify(existingAlumni));
      
      // Simulate API call delay
      setTimeout(() => {
        setIsSaving(false);
        setSaveSuccess(true);
        
        // Navigate to alumni directory after successful save
        setTimeout(() => {
          navigate('/alumni-directory');
        }, 1000);
      }, 1500);
    } else {
      setFormErrors(errors);
    }
  };

  const handleCancel = () => {
    navigate('/profile');
  };

  return (
    <div className="edit-profile-page">
      <div className="container">
        <div className="edit-profile-header">
          <h1>Edit Profile</h1>
          <p>Update your personal and professional information</p>
        </div>

        <form onSubmit={handleSubmit} className="profile-form">
          <div className="profile-form-grid">
            {/* Left Column - Personal Info */}
            <div className="form-section">
              <h3>Personal Information</h3>
              
              <div className="profile-image-upload">
                <div className="profile-image-container">
                  <img src={profileImage} alt="Profile" className="profile-image" />
                  <label className="change-photo-btn">
                    <FaCamera />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      style={{ display: 'none' }}
                    />
                  </label>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="firstName">First Name <span className="required">*</span></label>
                <div className="input-with-icon">
                  <FaUser className="input-icon" />
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className={formErrors.firstName ? 'error' : ''}
                  />
                </div>
                {formErrors.firstName && <span className="error-message">{formErrors.firstName}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="lastName">Last Name <span className="required">*</span></label>
                <div className="input-with-icon">
                  <FaUser className="input-icon" />
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className={formErrors.lastName ? 'error' : ''}
                  />
                </div>
                {formErrors.lastName && <span className="error-message">{formErrors.lastName}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email <span className="required">*</span></label>
                <div className="input-with-icon">
                  <FaEnvelope className="input-icon" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={formErrors.email ? 'error' : ''}
                  />
                </div>
                {formErrors.email && <span className="error-message">{formErrors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <div className="input-with-icon">
                  <FaPhone className="input-icon" />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="address">Address</label>
                <div className="input-with-icon">
                  <FaMapMarkerAlt className="input-icon" />
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </div>

            {/* Right Column - Education & Work */}
            <div className="form-section">
              <h3>Education</h3>
              
              <div className="form-group">
                <label htmlFor="graduationYear">Graduation Year <span className="required">*</span></label>
                <div className="input-with-icon">
                  <FaCalendarAlt className="input-icon" />
                  <select
                    id="graduationYear"
                    name="graduationYear"
                    value={formData.graduationYear}
                    onChange={handleInputChange}
                    className={formErrors.graduationYear ? 'error' : ''}
                  >
                    <option value="">Select Year</option>
                    {Array.from({length: 50}, (_, i) => new Date().getFullYear() - i).map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>
                {formErrors.graduationYear && <span className="error-message">{formErrors.graduationYear}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="degree">Degree <span className="required">*</span></label>
                <div className="input-with-icon">
                  <FaGraduationCap className="input-icon" />
                  <input
                    type="text"
                    id="degree"
                    name="degree"
                    value={formData.degree}
                    onChange={handleInputChange}
                    className={formErrors.degree ? 'error' : ''}
                  />
                </div>
                {formErrors.degree && <span className="error-message">{formErrors.degree}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="major">Major <span className="required">*</span></label>
                <div className="input-with-icon">
                  <FaGraduationCap className="input-icon" />
                  <input
                    type="text"
                    id="major"
                    name="major"
                    value={formData.major}
                    onChange={handleInputChange}
                    className={formErrors.major ? 'error' : ''}
                  />
                </div>
                {formErrors.major && <span className="error-message">{formErrors.major}</span>}
              </div>

              <h3 className="section-divider">Professional Information</h3>

              <div className="form-group">
                <label htmlFor="company">Company</label>
                <div className="input-with-icon">
                  <FaBriefcase className="input-icon" />
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="position">Position</label>
                <div className="input-with-icon">
                  <FaBriefcase className="input-icon" />
                  <input
                    type="text"
                    id="position"
                    name="position"
                    value={formData.position}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="industry">Industry</label>
                <div className="input-with-icon">
                  <FaBriefcase className="input-icon" />
                  <input
                    type="text"
                    id="industry"
                    name="industry"
                    value={formData.industry}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Full Width - Bio and Social */}
          <div className="form-section full-width">
            <h3>About You</h3>
            <div className="form-group">
              <label htmlFor="bio">Bio</label>
              <textarea
                id="bio"
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                rows="5"
                placeholder="Tell us about yourself, your career, and interests..."
              ></textarea>
            </div>

            <div className="social-links">
              <h3>Social Links</h3>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="linkedin">LinkedIn</label>
                  <div className="input-with-prefix">
                    <span className="input-prefix">linkedin.com/in/</span>
                    <input
                      type="text"
                      id="linkedin"
                      name="linkedin"
                      value={formData.linkedin}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="twitter">Twitter</label>
                  <div className="input-with-prefix">
                    <span className="input-prefix">twitter.com/</span>
                    <input
                      type="text"
                      id="twitter"
                      name="twitter"
                      value={formData.twitter}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleCancel}
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSaving}
            >
              {isSaving ? 'Saving...' : 'Save Changes'}
              {saveSuccess && <span className="save-success"><FaCheck /> Saved Successfully</span>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;