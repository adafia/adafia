import React from 'react';
import Contact from './contact';
import './styles/hire-me.scss';
import edem from './assets/edem.png';

const cv =
  'https://drive.google.com/file/d/1Ic1pVd2tUhzSfdDS5_bLw_NRKj9_S1AT/view?usp=sharing';

export default function HireMe() {
  return (
    <div className='hire-me-parent'>
      <div className='about-me'>
        <div className='profile-card'>
          <div className='avi'>
            <img src={edem} alt='edem' />
          </div>
          <div className='top-text'>
            <div className='name'>Samuel Adafia</div>
            <p>Software Engineer & UI/UX Designer</p>
          </div>
          <div className='career-profile'>
            <p>
              Technology and design enthusiast with a plethora of skills
              relevant to the field of software engineering. I also have an
              affinity for green building technology and being environmentally
              responsible.
            </p>
          </div>
          <a href={cv} target='_blank' rel='noopener noreferrer'>
            Read resume
          </a>
        </div>
      </div>
      <div className='contact-form'>
        <Contact />
      </div>
    </div>
  );
}
