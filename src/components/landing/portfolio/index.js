import React, { Fragment } from 'react';
import ProjectCard from './ProjectCard';
import './styles/portfolio.scss';
import projectData from './data/projects.json';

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
        <h2 className='heading'>Featured Engineering Projects</h2>
        <div className='projects'>{renderProjects()}</div>
      </div>
    </Fragment>
  );
}
