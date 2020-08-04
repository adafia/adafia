import React from 'react';
import './navbar.css';

const NavBar = () => {
    return (
        <div className='navbar'>
            <div id='logo' className='navbar-item'><strong>adafia</strong></div>
            <div id='home' className='navbar-item'>home</div>
            <div id='portfolio' className='navbar-item'>portfolio</div>
            <div id='blog' className='navbar-item'>blog</div>
        </div>
    );
};

export default NavBar;
