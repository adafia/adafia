import React, { Component } from 'react';
import Axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const baseUrl = 'https://us-central1-adafia-e9d63.cloudfunctions.net/api/email';

export default class Contact extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      email: '',
      message: '',
      disabled: false,
      sent: null,
    };
  }

  handleChange = event => {
    const target = event.target;
    const name = target.name;
    const value = target.type === 'checkbox' ? target.checked : target.value;
    this.setState({
      [name]: value,
    });
  };

  handleSubmit = event => {
    event.preventDefault();
    this.setState({
      disabled: true,
    });

    Axios.post(baseUrl, this.state)
      .then(res => {
        if (res.data.message === 'Email sent!') {
          toast.dark('🚀 Email sent!', {
            autoClose: false,
            hideProgressBar: true,
            closeButton: false
          })
          this.setState({
            disabled: false,
            sent: true,
          });
        } else {
          this.setState({
            disabled: false,
            sent: false,
          });
        }
      })
      .catch(err => {
        const errors = err.response.data.errors;
        if (errors.length) {
          errors.forEach(error =>
            toast.dark(error, {
              autoClose: false,
              hideProgressBar: true,
              closeButton: false
            })
          );
        }
        this.setState({
          disabled: false,
          sent: false,
        });
      });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <ToastContainer />
        <h2>Send me a message</h2>
        <label htmlFor='full-name'>
          <input
            id='full-name'
            name='name'
            placeholder='Fullname'
            type='text'
            value={this.state.name}
            onChange={this.handleChange}
          />
        </label>
        <label htmlFor='email'>
          <input
            id='email'
            name='email'
            placeholder='Email'
            type='email'
            value={this.state.email}
            onChange={this.handleChange}
          />
        </label>
        <label htmlFor='message'>
          <textarea
            id='message'
            name='message'
            placeholder='Type your message here...'
            as='textarea'
            rows='3'
            value={this.state.message}
            onChange={this.handleChange}
          />
        </label>
        <button type='submit' disabled={this.state.disabled}>
          Send
        </button>
      </form>
    );
  }
}
