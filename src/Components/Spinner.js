import React, { Component } from 'react'
import loading from './loading.webp'

export default class Spinner extends Component {
  render() {
    return (
      <div className='text-center'>
        <img src={loading} alt="loading" 
        style={{ width: "60px", height: "60px" }}/>
      </div>
    )
  }
}