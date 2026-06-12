import React from 'react'
import Navbar from './Navbar'
import Page1cont from './Page1cont'

const Section1 = (props) => {
  return (
    <div className='h-screen w-full'>
        <Navbar />
        <Page1cont user={props.user}/>
    </div>
  )
}

export default Section1
