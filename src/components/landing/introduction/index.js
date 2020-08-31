import React, { Fragment, Component } from 'react';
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
            <div className='designer'>
              <h2>designer.</h2>
              <p>
                UI/UX designer that takes pride in creating beautiful and
                functionally intuitive user interfaces that reward users with a
                satisfying experience.
              </p>
              <p>Take a look at some of my designs</p>
              <a
                href='https://dribbble.com/_adafia_'
                target='_blank'
                rel='noopener noreferrer'
              >
                <span>See designs</span>
              </a>
            </div>
            <div className='engineer'>
              <a
                href='https://github.com/adafia'
                target='_blank'
                rel='noopener noreferrer'
              >
                <span>See projects</span>
              </a>
              <p>
                Technology enthusiast with a plethora of skills relevant to the
                field of full-stack web application engineering and development.
              </p>
              <p>
                Experience in building both RESTFUL and GraphQL APIs with the
                MERN and PERN JavaScript stack.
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
