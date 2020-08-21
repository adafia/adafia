import React, { Fragment } from 'react';
import ProjectCard from './ProjectCard';
import './styles/portfolio.scss';
import projectData from './data/projects.json'

export default function Portfolio() {
  const renderProjects = () => {
    return projectData.map((project, idx) => {
      const { title, description, links } = project;
      return (
        <ProjectCard
          key={idx}
          title={title}
          description={description}
          links={links}
        />
      );
    });
  };

  return (
    <Fragment>
      <div className='portfolio-parent'>
        <div className='page-section'>
          <h2 className='section-header'>Portfolio</h2>
          <div className='vertical-line' />
          <h1 className='section-number'>02</h1>
        </div>
        <div className='projects'>{renderProjects()}</div>
      </div>
    </Fragment>
  );
}
