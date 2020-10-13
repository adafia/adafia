import React, { Fragment } from 'react';
import { Link } from  'react-router-dom'
import '../styles/button.scss'

export default ({location, buttonLabel, lightBg, external=false}) => {
  const renderButton = () => {
    if (external) {
      return (
        <a
          href={location}
          target='_blank'
          rel='noopener noreferrer'
          className={lightBg ? 'btnLight' : 'btnDark'}
        >
          <span>{buttonLabel}</span>
        </a>
      )
    } else {
      return (
        <Link to={location} className={lightBg ? 'btnLight' : 'btnDark'}>
          <span>{buttonLabel}</span>
        </Link>
      )
    }
  }

  return (
    <Fragment>
      {renderButton()}
    </Fragment>
  )
}
