import React, { Fragment } from 'react';
import Introduction from './introduction';
// import Portfolio from './portfolio';
import Engineer from '../engineer'
import HireMe from '../hire-me'
import Blog from '../blog';

export default function Landing() {
  return (
    <Fragment>
      <Introduction />
      <Engineer />
      <Blog />
      <HireMe />
    </Fragment>
  );
}
