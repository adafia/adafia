import React, { Fragment, Component } from 'react';
import { Link } from 'react-router-dom';
import $ from 'jquery';
import './styles/introduction.scss';

export default class Introduction extends Component {
  componentDidMount() {
    $(document).ready(function () {
      window.addEventListener('scroll', function () {
        let scroller = document.querySelector('.scroll-icon');
        let wheel = document.querySelector('.wheel');
        if (scroller) {
          scroller.classList.toggle('hide', window.scrollY > 300);
        }
        if (wheel) {
          wheel.classList.toggle('hide', window.scrollY > 450);
        }
      });
    });
  }
  render() {
    return (
      <Fragment>
        <div className='introduction-parent'>
          <div className='wrapper'>
            <div className='blogger'>
              <h2>blogger.</h2>
              <p>
                I document my learning journey through short blog posts on <em>dev.to</em>. This reminds me of how far I've grown as an engineer and also serves as a way for me to give back to the community that has contributed to building me up.
              </p>
              <p>Take a look at some of my blog posts. Share or provide feedback where necessary.</p>
              <a
                href='https://dev.to/adafia'
                target='_blank'
                rel='noopener noreferrer'
              >
                <span>See blogs</span>
              </a>
            </div>
            <div className='engineer'>
              <Link to='/engineer'>
                <span>See projects</span>
              </Link>
              <p>
                I am a technology enthusiast with professional experience in Full-Stack Software Engineering and Development.
              </p>
              <p>
                I build RESTful APIs with Node.js, manage and persist data with MongoDB or PostgreSQL, and connect them to single-page client-side applications built with React.js.
              </p>
              <h2>engineer.</h2>
            </div>
          </div>
          <div className='scroll-icon'>
            <span className='wheel'></span>
          </div>
        </div>
      </Fragment>
    );
  }
}
