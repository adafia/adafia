import React from 'react';
import { Route, Switch } from 'react-router-dom';
import NavBar from '../navigation';
import Landing from '../landing';
import Blog from '../blog';
import HireMe from '../hire-me';
import Resume from '../hire-me/resume';
import ResumeMobile from '../hire-me/resume-mobile';
import Engineer from '../engineer';

export default function Routes () {
  return (
    <div>
      <NavBar />
      <Switch>
          <Route exact path='/' component={Landing} />
          <Route exact path='/blog' component={Blog} />
          <Route exact path='/hire-me' component={HireMe} />
          <Route exact path='/resume' component={Resume} />
          <Route exact path='/resume-mobile' component={ResumeMobile} />
          <Route exact path='/engineer' component={Engineer} />
      </Switch>
    </div>
  );
};


