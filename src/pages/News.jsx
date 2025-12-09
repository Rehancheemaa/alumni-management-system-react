import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaUser, FaTags, FaSearch, FaFilter, FaChevronRight } from 'react-icons/fa';
import '../styles/News.css';

const News = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock news data
  const newsItems = [
    {
      id: 1,
      title: "University Launches New Research Center for AI and Ethics",
      excerpt: "The new center will focus on the ethical implications of artificial intelligence and develop frameworks for responsible AI development and deployment.",
      date: "2023-10-15",
      author: "Dr. Sarah Johnson",
      category: "research",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      tags: ["AI", "Research", "Ethics"]
    },
    {
      id: 2,
      title: "Alumni Spotlight: John Smith's Journey to Becoming a Tech Entrepreneur",
      excerpt: "John Smith (Class of '10) shares his inspiring journey from computer science student to successful tech entrepreneur and how his time at the university shaped his career.",
      date: "2023-10-10",
      author: "Alumni Relations",
      category: "alumni-stories",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
      tags: ["Alumni", "Entrepreneurship", "Success Stories"]
    },
    {
      id: 3,
      title: "Campus Renovation Project Breaks Ground",
      excerpt: "The university has begun construction on a new state-of-the-art student center that will provide modern facilities for student activities and organizations.",
      date: "2023-10-05",
      author: "Campus News",
      category: "campus-news",
      image: "https://images.unsplash.com/photo-1523050853548-0a6e2e8c9e1f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      tags: ["Campus", "Facilities", "Construction"]
    },
    {
      id: 4,
      title: "Annual Research Symposium Showcases Student Innovation",
      excerpt: "Undergraduate and graduate students presented their research projects at the 15th Annual Research Symposium, highlighting innovative work across various disciplines.",
      date: "2023-09-28",
      author: "Research Office",
      category: "research",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      tags: ["Research", "Students", "Symposium"]
    },
    {
      id: 5,
      title: "Alumni Association Announces New Board Members",
      excerpt: "The Alumni Association welcomes five new members to its board of directors, bringing diverse expertise and fresh perspectives to guide alumni engagement efforts.",
      date: "2023-09-20",
      author: "Alumni Relations",
      category: "alumni-news",
      image: "https://images.unsplash.com/photo-1521791055366-0d553872125f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      tags: ["Alumni", "Leadership", "Association"]
    },
    {
      id: 6,
      title: "University Ranks Among Top 50 in National Survey",
      excerpt: "The university has been ranked among the top 50 national universities in the latest U.S. News & World Report rankings, recognizing academic excellence and student outcomes.",
      date: "2023-09-15",
      author: "University Communications",
      category: "awards",
      image: "https://images.unsplash.com/photo-1523050853548-0a6e2e8c9e1f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      tags: ["Rankings", "Achievement", "Awards"]
    }
  ];

  const categories = [
    { id: 'all', name: 'All News' },
    { id: 'campus-news', name: 'Campus News' },
    { id: 'alumni-news', name: 'Alumni News' },
    { id: 'research', name: 'Research' },
    { id: 'awards', name: 'Awards & Recognition' },
    { id: 'alumni-stories', name: 'Alumni Stories' }
  ];

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const filteredNews = newsItems.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="news-page">
      {/* Hero Section */}
      <div className="news-hero">
        <div className="ccontainer">
          <h1>News & Stories</h1>
          <p>Stay updated with the latest news, research, and stories from our university community.</p>
        </div>
      </div>

      <div className="container">
        {/* Search and Filter Section */}
        <div className="news-filters">
          <div className="search-container">
            <div className="search-bar">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search news..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="filter-toggle">
              <FaFilter /> Filters
            </button>
          </div>

          <div className="category-tabs">
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-tab ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* News Grid */}
        <div className="news-grid">
          {filteredNews.length > 0 ? (
            filteredNews.map(item => (
              <article key={item.id} className="news-card">
                <div className="news-image">
                  <img src={item.image} alt={item.title} />
                  <div className="category-badge">{categories.find(cat => cat.id === item.category)?.name}</div>
                </div>
                <div className="news-content">
                  <div className="news-meta">
                    <span className="meta-item">
                      <FaCalendarAlt /> {formatDate(item.date)}
                    </span>
                    <span className="meta-item">
                      <FaUser /> {item.author}
                    </span>
                  </div>
                  <h2>{item.title}</h2>
                  <p className="excerpt">{item.excerpt}</p>
                  <div className="news-tags">
                    {item.tags.map((tag, index) => (
                      <span key={index} className="tag">{tag}</span>
                    ))}
                  </div>
                  <Link to={`/news/${item.id}`} className="read-more">
                    Read More <FaChevronRight />
                  </Link>
                </div>
              </article>
            ))
          ) : (
            <div className="no-results">
              <h3>No news articles found matching your search criteria.</h3>
              <p>Try adjusting your search or filter to find what you're looking for.</p>
            </div>
          )}
        </div>

        {/* Newsletter Signup */}
        <div className="newsletter-section">
          <div className="newsletter-content">
            <h2>Stay Updated</h2>
            <p>Subscribe to our newsletter to receive the latest news and updates directly to your inbox.</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Enter your email address" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;