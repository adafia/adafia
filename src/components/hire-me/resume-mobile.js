import React from 'react';
import './styles/resume-mobile.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDownload } from '@fortawesome/free-solid-svg-icons';

export default function ResumeMobile() {

  const cv =
    'https://drive.google.com/file/d/1IjzjjbuHDDjj-liYrCxB5nWaB5QJZhKA/view?usp=sharing';

  return (
    <div className='resume-mobile'>

      <div className='wrapper'>
        <p className='text'>
          This redirects you to a google drive with my resume.
        </p>
        <a
          className='download'
          href={cv}
          target='_blank'
          rel='noopener noreferrer'
        >
          <FontAwesomeIcon className='icon' icon={faDownload} />
        </a>
      </div>

    </div>
  );
}
