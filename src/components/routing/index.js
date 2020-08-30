import React from 'react';
import { Route, Switch } from 'react-router-dom';
import NavBar from '../navigation';
import Landing from '../landing';
import Blog from '../blog';

export default function Routes () {
  return (
    <div>
      <NavBar />
      <Switch>
          <Route exact path='/' component={Landing} />
          <Route exact path='/blog' component={Blog} />
      </Switch>
    </div>
  );
};


