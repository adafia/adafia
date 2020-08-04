import React from 'react';
import './home.css'

export default function Home() {
    return (
        <div className='container'>
            <div className='stack'>
                <p>
                    Tech Stack: <strong>MERN</strong> & <strong>PERN</strong>
                </p>
                <p>Node.js</p>
                <p>Express.js</p>
                <p>React.js</p>
                <p>Redux</p>
                <p>MongoDB</p>
                <p>PostgreSQL</p>
            </div>
            <div className='page-section'>
              <h1 className='section-number'>01</h1>
              <div className='v1' />
              <h2 className='section-header'>Introduction</h2>
            </div>
            <div className='intro-text'>
                <p>
                    I am <strong>Samuel Adafia</strong>
                </p>
                <p>a full-stack software engineer.</p>
            </div>
        </div>
    );
}
