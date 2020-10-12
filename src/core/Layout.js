import React from 'react';
import Menu from './Menu'

export default ({ className = 'container', children }) => {
  return (
    <div>
      <Menu />
      <div className={className}>
        {children}
      </div>
    </div>
  )
}