import React, { Fragment } from 'react';
import Introduction from './introduction';
import Portfolio from './portfolio';
import HireMe from '../hire-me'

export default function Landing() {
  return (
    <Fragment>
      <Introduction />
      <Portfolio />
      <HireMe />
    </Fragment>
  );
}
