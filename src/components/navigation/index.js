import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import './styles/navbar.scss';
import flame from './assets/flame.svg';

const NavBar = () => {
  window.addEventListener('scroll', function () {
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 690);
  });

  const logoName = '{ Samuel Adafia }';
  return (
    <Fragment>
      <header className='navbar'>
        <Link to='/' className='logo-wrap'>
          <img className='logo' src={flame} alt='flame-logo' />
          <p>{logoName}</p>
        </Link>
        <nav>
          <ul className='nav-links'>
            <li>
              <Link to='/'>home</Link>
            </li>
            <li>
              <Link to='/designer'>designer</Link>
            </li>
            <li>
              <Link to='/engineer'>engineer</Link>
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
    </Fragment>
  );
};

export default NavBar;
