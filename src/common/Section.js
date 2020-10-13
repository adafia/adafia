import React, { Fragment } from 'react'
import Button from './Button'
import '../styles/section.scss'

export default ({ lightBg, topLine, lightText, lightTextDesc, headline, description, buttonLabel, img, alt, imgStart }) => {
  return (
    <Fragment>
      <div 
        className={lightBg ? 'section__hero-section' : 'section__hero-section darkBg'}
      >
      <div className="section-wrapper">
        <div 
          className="row section__hero-row"
          style={{ display: 'flex', flexDirection: imgStart === 'start' ? 'row-reverse' : 'row' }}
        >
        <div className="col">
          <div className="section__hero-text-wrapper">
            <div className="top-line">{topLine}</div>
            <h1 className={lightText ? 'heading' : 'heading dark'}>{headline}</h1>
            <p className={lightTextDesc ? 'section__hero-subtitle' : 'section__hero-subtitle dark'}>{description}</p>
            <Button location='/' buttonLabel={buttonLabel} lightBg={lightBg}/>
          </div>
        </div>
        <div className="col">
          <div className="section__hero-img-wrapper">
            <img src={img} alt={alt} className='section__hero-img'/>
          </div>
        </div>
        </div>
      </div>
      
      </div>
    </Fragment>
  )
}
