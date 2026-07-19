import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCalendar, FaClock, FaTag } from 'react-icons/fa';
import Button from '../ui/Button';

function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');

  const posts = [
    {
      id: 1,
      slug: 'building-ultra-premium-portfolio',
      title: 'Building an Ultra-Premium Portfolio',
      excerpt: 'Learn how to create a stunning portfolio that stands out from the crowd with modern design patterns.',
      category: 'Web Development',
      date: 'July 15, 2026',
      readTime: '5 min read',
      tags: ['React', 'Design', 'Portfolio'],
      image: '📝',
      featured: true,
    },
    {
      id: 2,
      slug: 'react-hooks-patterns',
      title: 'Advanced React Hooks Patterns',
      excerpt: 'Master advanced React hooks patterns to build more reusable and maintainable components.',
      category: 'React',
      date: 'July 12, 2026',
      readTime: '8 min read',
      tags: ['React', 'Hooks'],
      image: '⚛️',
      featured: false,
    },
    {
      id: 3,
      slug: 'ai-web-development',
      title: 'AI in Web Development',
      excerpt: 'Exploring how artificial intelligence is revolutionizing web development and what it means for developers.',
      category: 'AI',
      date: 'July 8, 2026',
      readTime: '6 min read',
      tags: ['AI', 'Future Tech'],
      image: '🤖',
      featured: false,
    },
  ];

  const categories = ['all', 'Web Development', 'React', 'AI', 'Design'];

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'all' || post.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="section blog-section" id="blog">
      <div className="container">
        <div className="section-header">
          <h2>Blog</h2>
          <div className="line"></div>
          <p className="subtitle">Insights, tutorials, and thoughts</p>
        </div>

        <div className="blog-controls">
          <div className="blog-search">
            <input
              type="text"
              placeholder="Search blog posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <button className="search-btn">
              <i className="fas fa-search"></i>
            </button>
          </div>
          <div className="blog-categories">
            {categories.map(cat => (
              <button
                key={cat}
                className={`category-btn ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="blog-grid">
          {filteredPosts.map(post => (
            <Link to={`/blog/${post.slug}`} key={post.id} className="blog-card">
              <div className="blog-image">
                <span className="blog-emoji">{post.image}</span>
                {post.featured && (
                  <span className="featured-tag">Featured</span>
                )}
              </div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span className="blog-date">
                    <FaCalendar /> {post.date}
                  </span>
                  <span className="blog-read-time">
                    <FaClock /> {post.readTime}
                  </span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div className="blog-tags">
                  {post.tags.map((tag, index) => (
                    <span key={index} className="blog-tag">
                      <FaTag /> {tag}
                    </span>
                  ))}
                </div>
                <div className="blog-read-more">
                  Read More <i className="fas fa-arrow-right"></i>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="blog-cta">
          <Link to="/blog">
            <Button variant="secondary" icon={<i className="fas fa-arrow-right"></i>}>
              View All Posts
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Blog;
