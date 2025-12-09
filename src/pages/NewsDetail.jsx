import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaCalendarAlt, FaUser, FaTags, FaArrowLeft, FaShareAlt, FaFacebook, FaTwitter, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import '../styles/NewsDetail.css';

const NewsDetail = () => {
  const { id } = useParams();
  
  // In a real app, this would be fetched from an API
  const newsItem = {
    id: id,
    title: "University Launches New Research Center for AI and Ethics",
    content: `
      <p>The University is proud to announce the establishment of the Center for Artificial Intelligence and Ethics, a new research hub dedicated to exploring the ethical dimensions of artificial intelligence and developing frameworks for responsible AI development and deployment.</p>
      
      <h3>Advancing Ethical AI</h3>
      <p>With AI technologies becoming increasingly integrated into various aspects of society, the center aims to address critical questions about fairness, accountability, and transparency in AI systems. The interdisciplinary team of researchers will work on projects ranging from bias detection in machine learning algorithms to the societal impacts of autonomous systems.</p>
      
      <p>"As AI continues to transform our world, it's crucial that we ensure these technologies are developed and deployed in ways that align with human values and ethical principles," said Dr. Sarah Johnson, the center's founding director. "Our goal is to bridge the gap between technical innovation and ethical responsibility."</p>
      
      <h3>Research Focus Areas</h3>
      <p>The center will focus on several key areas:</p>
      <ul>
        <li><strong>Algorithmic Bias and Fairness:</strong> Developing methods to detect and mitigate bias in AI systems to ensure fair treatment across different demographic groups.</li>
        <li><strong>Transparency and Explainability:</strong> Creating more interpretable AI models that can explain their decisions in human-understandable terms.</li>
        <li><strong>Privacy-Preserving AI:</strong> Exploring techniques like federated learning and differential privacy to protect sensitive data while enabling AI innovation.</li>
        <li><strong>AI Policy and Governance:</strong> Informing the development of policies and regulations that promote responsible AI development and use.</li>
      </ul>
      
      <h3>Industry and Academic Collaboration</h3>
      <p>The center has already established partnerships with leading technology companies, government agencies, and non-profit organizations. These collaborations will provide students with unique opportunities for internships, research projects, and career development in the growing field of AI ethics.</p>
      
      <p>"We're excited to work with industry partners to translate academic research into practical solutions that address real-world challenges," added Dr. Johnson. "By bringing together diverse perspectives, we can help shape the future of AI in a way that benefits all of society."</p>
      
      <p>The center will officially open its doors next month and will host an inaugural symposium featuring leading experts in AI ethics from around the world.</p>
    `,
    date: "2023-10-15",
    author: "Dr. Sarah Johnson",
    category: "research",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    tags: ["AI", "Research", "Ethics", "Technology", "Innovation"]
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const shareOnSocial = (platform) => {
    const url = window.location.href;
    const title = newsItem.title;
    let shareUrl = '';
    
    switch(platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        break;
      case 'email':
        shareUrl = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`Check out this article: ${url}`)}`;
        break;
      default:
        return;
    }
    
    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="news-detail-page">
      {/* Back to News Link */}
      <div className="container">
        <Link to="/news" className="back-link">
          <FaArrowLeft /> Back to News
        </Link>
      </div>

      {/* Article Header */}
      <div className="article-header">
        <div className="container">
          <div className="article-category">Research</div>
          <h1>{newsItem.title}</h1>
          <div className="article-meta">
            <span className="meta-item">
              <FaUser /> {newsItem.author}
            </span>
            <span className="meta-item">
              <FaCalendarAlt /> {formatDate(newsItem.date)}
            </span>
          </div>
        </div>
      </div>

      {/* Article Image */}
      <div className="article-image">
        <img src={newsItem.image} alt={newsItem.title} />
      </div>

      <div className="container">
        <div className="article-content">
          {/* Main Content */}
          <div className="main-content">
            <div 
              className="article-body" 
              dangerouslySetInnerHTML={{ __html: newsItem.content }} 
            />
            
            {/* Tags */}
            <div className="article-tags">
              <FaTags className="tags-icon" />
              <div className="tags-list">
                {newsItem.tags.map((tag, index) => (
                  <span key={index} className="tag">{tag}</span>
                ))}
              </div>
            </div>
            
            {/* Share Buttons */}
            <div className="share-section">
              <h4>Share this article</h4>
              <div className="share-buttons">
                <button 
                  className="share-btn facebook" 
                  onClick={() => shareOnSocial('facebook')}
                  aria-label="Share on Facebook"
                >
                  <FaFacebook />
                </button>
                <button 
                  className="share-btn twitter" 
                  onClick={() => shareOnSocial('twitter')}
                  aria-label="Share on Twitter"
                >
                  <FaTwitter />
                </button>
                <button 
                  className="share-btn linkedin" 
                  onClick={() => shareOnSocial('linkedin')}
                  aria-label="Share on LinkedIn"
                >
                  <FaLinkedin />
                </button>
                <button 
                  className="share-btn email" 
                  onClick={() => shareOnSocial('email')}
                  aria-label="Share via Email"
                >
                  <FaEnvelope />
                </button>
              </div>
            </div>
          </div>
          
          {/* Sidebar */}
          <aside className="article-sidebar">
            <div className="sidebar-card">
              <h3>About the Author</h3>
              <div className="author-info">
                <div className="author-avatar">
                  <img 
                    src="https://randomuser.me/api/portraits/women/44.jpg" 
                    alt={newsItem.author} 
                  />
                </div>
                <div className="author-details">
                  <h4>{newsItem.author}</h4>
                  <p className="author-title">Director, Center for AI and Ethics</p>
                  <p className="author-bio">
                    Dr. Sarah Johnson is a leading expert in artificial intelligence ethics with over 15 years of experience in the field. Her research focuses on the societal impacts of AI and developing frameworks for responsible AI development.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="sidebar-card related-articles">
              <h3>Related Articles</h3>
              <div className="related-article">
                <h4>
                  <a href="/news/ai-ethics-conference">Ethics in AI: Global Conference Highlights</a>
                </h4>
                <span className="article-date">September 28, 2023</span>
              </div>
              <div className="related-article">
                <h4>
                  <a href="/news/ai-research-grant">University Receives $5M Grant for AI Research</a>
                </h4>
                <span className="article-date">September 15, 2023</span>
              </div>
              <div className="related-article">
                <h4>
                  <a href="/news/tech-ethics-forum">Tech Ethics Forum Brings Together Industry Leaders</a>
                </h4>
                <span className="article-date">August 22, 2023</span>
              </div>
            </div>
            
            <div className="sidebar-card newsletter-card">
              <h3>Stay Updated</h3>
              <p>Subscribe to our newsletter for the latest news and updates.</p>
              <form className="newsletter-form">
                <input type="email" placeholder="Your email address" required />
                <button type="submit">Subscribe</button>
              </form>
            </div>
          </aside>
        </div>
      </div>
      
      {/* More News Section */}
      <section className="more-news">
        <div className="container">
          <h2>More News</h2>
          <div className="news-grid">
            <article className="news-card">
              <div className="news-image">
                <img 
                  src="https://images.unsplash.com/photo-1521791055366-0d553872125f?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80" 
                  alt="Alumni Association" 
                />
              </div>
              <div className="news-content">
                <span className="news-category">Alumni News</span>
                <h3>Alumni Association Announces New Board Members</h3>
                <p>The Alumni Association welcomes five new members to its board of directors, bringing diverse expertise and fresh perspectives.</p>
                <a href="/news/alumni-board" className="read-more">Read More</a>
              </div>
            </article>
            
            <article className="news-card">
              <div className="news-image">
                <img 
                  src="https://images.unsplash.com/photo-1523050853548-0a6e2e8c9e1f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
                  alt="Campus Renovation" 
                />
              </div>
              <div className="news-content">
                <span className="news-category">Campus News</span>
                <h3>Campus Renovation Project Breaks Ground</h3>
                <p>The university has begun construction on a new state-of-the-art student center that will provide modern facilities for student activities.</p>
                <a href="/news/campus-renovation" className="read-more">Read More</a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewsDetail;