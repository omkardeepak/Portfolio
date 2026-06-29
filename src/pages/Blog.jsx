import React, { useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import './Blog.css';

const blogData = [
  {
    id: 1,
    title: 'Docker Basics Explained: Images, Containers, and Compose',
    date: 'Dec 22, 2025',
    description: 'Docker made easy for beginners. The first time I heard terms like containerisation, dockerising, and images, I was confused and completely lost.',
    url: 'https://medium.com/@omkardeepak444'
  }
];

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBlogs = blogData.filter(blog => 
    blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="blog-page animate-fade-in stagger-1">
      <div className="blog-header">
        <div className="blog-title-col">
          <h1 className="section-title">Blogs</h1>
          <p className="blog-subtitle">
            A collection of my thoughts, technical deep dives, and learnings as I navigate the world of software engineering.
          </p>
        </div>
        <div className="blog-search-col">
          <div className="search-bar">
            <FiSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="blog-grid">
        {filteredBlogs.map((blog, index) => (
          <a href={blog.url} target="_blank" rel="noopener noreferrer" className="blog-card animate-fade-in" style={{ animationDelay: `${0.1 * (index + 1)}s` }} key={blog.id}>
            <h2 className="blog-title">{blog.title}</h2>
            <p className="blog-date">{blog.date}</p>
            <p className="blog-desc">{blog.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Blog;
