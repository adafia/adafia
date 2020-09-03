import React from 'react';
import Contact from './contact';
import './styles/hire-me.scss';
import edem from './assets/sam.JPG';

const cv =
  'https://drive.google.com/file/d/1Ic1pVd2tUhzSfdDS5_bLw_NRKj9_S1AT/view?usp=sharing';

export default function HireMe() {
  return (
    <div className='hire-me-parent'>
      <h2 className='heading'>Contact Me</h2>
      <div className='wrapper'>
        <div className='about-me'>
          <div className='avi'>
            <img src={edem} alt='edem' />
          </div>
          <div className='career-profile'>
            <h3 className='name'>Samuel Adafia</h3>
            <h4>Software Engineer & UI/UX Designer</h4>
            <p>
              Technology and design enthusiast with a plethora of skills
              relevant to the field of software engineering.
            </p>
            <div className='read-resume'>
              <a href={cv} target='_blank' rel='noopener noreferrer'>
                Resume
              </a>
            </div>
          </div>
        </div>
        <div className='contact-form'>
          <Contact />
        </div>
      </div>
    </div>
  );
}
