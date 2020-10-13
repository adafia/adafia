import React from 'react';
import NavBar from './NavBar'

export default ({ className = 'container', children }) => {
  return (
    <div>
      <NavBar />
      <div className={className}>
        {children}
      </div>
    </div>
  )
}