import React from 'react';
import { Route, Switch } from 'react-router-dom';
import NavBar from '../navigation';
import Home from '../home';

export default function Routes () {
  return (
    <div>
      <NavBar />
      <Switch>
          <Route exact path='/' component={Home} />
      </Switch>
    </div>
  );
};


