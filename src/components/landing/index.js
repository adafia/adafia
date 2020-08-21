import React, { Fragment } from 'react';
import Introduction from './introduction';
import Portfolio from './portfolio';

export default function Landing() {
  return (
    <Fragment>
      <Introduction />
      <Portfolio />
    </Fragment>
  );
}
