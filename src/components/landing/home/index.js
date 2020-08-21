import React, { Fragment } from 'react';
import './styles/home.scss';
import owl from './assets/owl-white.svg';

export default function Home() {
  return (
    <Fragment>
      <div className='home-parent'>
        <div className='summary'>
          <div className='profile-card'>
            <p>
              I am <strong>Samuel Adafia</strong>
            </p>
            <p>a full-stack software engineer.</p>
          </div>
        </div>
        <div className='page-section'>
          <h1 className='section-number'>01</h1>
          <div className='vertical-line' />
          <h2 className='section-header'>Introduction</h2>
        </div>
        <div className='stack'>
          <div className='text'>
            <p>
              Tech Stack: <strong>MERN</strong> & <strong>PERN</strong>
            </p>
            <ul>
              <li>Node.js</li>
              <li>Express.js</li>
              <li>React.js</li>
              <li>Redux</li>
              <li>MongoDB</li>
              <li>PostgreSQL</li>
            </ul>
          </div>
          <img className='owl-outline' src={owl} alt='owl-outline' />
        </div>
      </div>
    </Fragment>
  );
}
