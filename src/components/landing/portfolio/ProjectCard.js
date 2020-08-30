import React from 'react';
import CardLink from './CardLink';

export default function ProjectCard({ title, description, image, links }) {
  const renderCardLink = () => {
    return links.map((link, idx) => {
      const { live, code } = link;
      let href, text, className;
      if (live) {
        className = 'live';
        href = live;
        text = 'See project';
      }
      if (code) {
        className = 'code';
        href = code;
        text = 'See code';
      }
      return (
        <CardLink key={idx} className={className} link={href} text={text} />
      );
    });
  };
  return (
    <div className='project-card'>
      <div className='project-info'>
        <h1 className='project-title'>{title}</h1>
        <p className="project-description">{description}</p>
      </div>
      <div className="card-buttons">{renderCardLink()}</div>
    </div>
  );
}
