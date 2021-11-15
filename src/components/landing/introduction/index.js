import React, { Fragment, Component } from 'react';
import { Link } from 'react-router-dom';
import './styles/introduction.scss';

export default class Introduction extends Component {
  render() {
    return (
      <Fragment>
        <div className='introduction-parent'>
          <div className='wrapper'>
            <div className='blogger'>
              <h2>about me</h2>
              <p>
                Hello, my name is Samuel Adafia, welcome to my slice of the internet. I'm a Youtube and Udemy trained full-stack web developer.
              </p>
              <p>I love building software and have been building for the web for the past 5 years. I'm currently studying mechatronic engineering so I can build robots and the software that makes them functional.
              </p>
              <Link to='/engineer'>
                <span>See projects</span>
              </Link>
            </div>
            <div className='engineer'>
              <Link to='/blog'>
                <span>See blogs</span>
              </Link>
              <p>
                I document my learning journey through short blog posts on <em>dev.to</em>. Doing this reminds me of how far I've grown as a developer and also serves as a way for me to give back to the amazing developer community that has contributed to my success.
              </p>
              <h2>blogging.</h2>
            </div>
          </div>
        </div>
      </Fragment>
    );
  }
}
