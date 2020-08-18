import React from 'react';
import { Link } from 'react-router-dom';
import './styles/navbar.css';
import flame from './assets/flame.svg';

const NavBar = () => {
  const logoName = '{ adafia }'
  return (
    <header className='navbar'>
      <Link to='/home' className='logo-wrap'>
        <img className='logo' src={flame} alt='flame-logo' />
        <p>{logoName}</p>
      </Link>
      <nav>
        <ul className='nav-links'>
          <li>
            <Link to='/home'>home</Link>
          </li>
          <li>
            <Link to='/portfolio'>portfolio</Link>
          </li>
          <li>
            <Link to='/blog'>blog</Link>
          </li>
        </ul>
      </nav>
      <Link to='/hire-me'>
        <button>hire me</button>
      </Link>
    </header>
  );
};

export default NavBar;
