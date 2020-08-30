import React, { Fragment, useState, useEffect } from 'react';
import './styles/blog.scss';

export default function Blog() {
  const [blogs, setBlogs] = useState(null);

  useEffect(() => {
    getBlogs();
  }, []);

  const getBlogs = async () => {
    const response = await fetch('https://dev.to/api/articles?username=adafia');
    const data = await response.json();
    setBlogs(data);
  };

  const renderBlogs = () => {
    if (blogs !== null) {
      console.log(blogs);

      return blogs.map((blog, idx) => {
        const renderTags = () => {
          return blog.tag_list.map((tag, tagIdx) => (
            <span key={tagIdx}>{`#${tag}`}</span>
          ));
        };
        return (
          <div className='blog-card' key={idx}>
            <img src={blog.cover_image || blog.social_image} alt={blog.slug} />
            <div className='blog-details'>
              <div className='blog-title'>
                <a
                  href={blog.canonical_url}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  {blog.title}
                </a>
              </div>
              <div className='tags'>{renderTags()}</div>
              <p className='blog-description'>{blog.description}</p>
            </div>
            <a
            className="read-blog"  
            href={blog.canonical_url}
              target='_blank'
              rel='noopener noreferrer'
            >
              Read blog
            </a>
          </div>
        );
      });
    }
  };

  return (
    <Fragment>
      <div className='blog-parent'>
        <h1 className='heading'>Blogs</h1>
        <div className='blogs'>{renderBlogs()}</div>
      </div>
    </Fragment>
  );
}
