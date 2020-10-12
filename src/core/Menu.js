import React from 'react';
import { Link, withRouter} from 'react-router-dom'
import flame from '../assets/flame.svg'

const isActive = (history, path) => {
  if (history.location.pathname === path) {
    return { color: '#003049' };
  } else {
    return { color: '#212121' };
  }
}

const Menu = ({ history }) => {
  return (
  <nav className="navbar navbar-expand-lg navbar-light container-fluid">
    <Link className="navbar-brand" to="/" style={isActive(history, '/')}>
      <img className='logo' src={flame} style={{ height: '2rem'}} alt='flame-logo' />
    </Link>
    <button 
      className="navbar-toggler" 
      type="button" 
      data-toggle="collapse" 
      data-target="#navbarText" 
      aria-controls="navbarText" 
      aria-expanded="false" 
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarText">
      <ul className="navbar-nav mr-auto">
        <li className="nav-item active">
          <Link className="nav-link" to="/" style={isActive(history, '/')}>Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/about" style={isActive(history, '/about')}>About</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/blog" style={isActive(history, '/blog')}>Blog</Link>
        </li>
      </ul>
      <span className="navbar-text">
        <Link to="/hire-me" style={isActive(history, '/hire-me')}>Hire me</Link>
      </span>
    </div>
  </nav>
  )
}

export default withRouter(Menu)