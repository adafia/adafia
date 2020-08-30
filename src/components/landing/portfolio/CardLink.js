import React from 'react';

export default function CardLink({ link, className, text }) {
  // console.log(link)
  return (
    <a
      className={`project-cta ${className}`}
      href={link}
      target='_blank'
      rel='noopener noreferrer'
    >
      {text}
    </a>
  );
}
