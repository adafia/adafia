import React from 'react';
import './styles/engineer.scss';
import projectData from '../landing/portfolio/data/projects.json';

export default function Engineer() {
  const renderCardLink = links => {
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
        <a
          key={idx}
          className={className}
          href={href}
          target='_blank'
          rel='noopener noreferrer'
        >
          {text}
        </a>
      );
    });
  };
  const renderProjects = () => {
    return projectData.map((project, idx) => {
      const { title, description, links } = project;
      return (
        <div key={idx} className='project-box bg1'>
          <div className='project-title'>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <div className='project-btns'>{renderCardLink(links)}</div>
        </div>
      );
    });
  };

  return (
    <div className='engineer-parent'>
      <h2 className='heading'>Featured Engineering Projects</h2>
      <div className='grid-container'>{renderProjects()}</div>
    </div>
  );
}
