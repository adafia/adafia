import React, { Fragment, Component } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCode,
  faCodeBranch,
  faFileAlt,
  faPencilRuler,
  faFireAlt,
} from '@fortawesome/free-solid-svg-icons';
import $ from 'jquery';
import './styles/navbar.scss';
import flame from './assets/flame.svg';

class NavBar extends Component {
  componentDidMount() {
    window.addEventListener('scroll', function () {
      let header = document.querySelector('header');
      header.classList.toggle('sticky', window.scrollY > 690);
    });

    $(document).ready(function () {
      $('.menu li a').click(function () {
        let position = $(this).position();
        let margin = 12;
        $('.slider').css({
          left: +position.left + margin,
          transform: 'translateX(0)',
        });

        $('.menu li a').removeClass('active-icon');
        $(this).addClass('active-icon');
      });
    });
  }

  render() {
    const logoName = 'adafia';
    return (
      <Fragment>
        <header className='navbar'>
          <Link to='/' className='logo-wrap'>
            <img className='logo' src={flame} alt='flame-logo' />
            <p>{logoName}</p>
          </Link>
          <nav>
            <ul className='nav-links'>
              <li className='nav-item'>
                <Link to='/'>home</Link>
              </li>
              <li className='nav-item'>
                <a
                  href='https://dribbble.com/_adafia_'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  designer
                </a>
              </li>
              <li className='nav-item'>
                <a
                  href='https://github.com/adafia'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  engineer
                </a>
              </li>
            </ul>
          </nav>
          <Link className='hire-me' to='/hire-me'>
            <span>Hire me</span>
          </Link>
        </header>
        <footer className='footer'>
          <Link to='/blog' className='blog'>
            BLOG
          </Link>
        </footer>
        <div className='mobile-logo'>
          <Link to='/' className='logo-wrap'>
            <img className='logo' src={flame} alt='flame-logo' />
            <p>{logoName}</p>
          </Link>
        </div>
        <div className='mobile-menu'>
          <ul className='menu'>
            <div className='slider'></div>
            <li>
              <Link to='/blog'>
                <FontAwesomeIcon className='icon' icon={faFileAlt} />
                <span>Blog</span>
              </Link>
            </li>
            <li>
              <a
                href='https://dribbble.com/_adafia_'
                target='_blank'
                rel='noopener noreferrer'
              >
                <FontAwesomeIcon className='icon' icon={faPencilRuler} />
                <span>Designer</span>
              </a>
            </li>
            <li>
              <Link to='/' className='active-icon'>
                <FontAwesomeIcon className='icon' icon={faFireAlt} />
                <span>Home</span>
              </Link>
            </li>
            <li>
              <a
                href='https://github.com/adafia'
                target='_blank'
                rel='noopener noreferrer'
              >
                <FontAwesomeIcon className='icon' icon={faCode} />
                <span>Engineer</span>
              </a>
            </li>
            <li>
              <Link to='/hire-me'>
                <FontAwesomeIcon className='icon' icon={faCodeBranch} />
                <span>Hire me</span>
              </Link>
            </li>
          </ul>
        </div>
      </Fragment>
    );
  }
}

export default NavBar;
