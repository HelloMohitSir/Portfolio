import React from 'react';
import { useParams, Link } from 'react-router-dom';

function BlogPost() {
  const { slug } = useParams();
  return (
    <section className="section">
      <div className="container">
        <h2>Blog Post: {slug}</h2>
        <p>Full blog post content coming soon...</p>
        <Link to="/blog">← Back to Blog</Link>
      </div>
    </section>
  );
}

export default BlogPost;
