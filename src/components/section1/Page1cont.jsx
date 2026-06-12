import React from 'react'
import Leftcont from './Leftcont'
import Rightcont from './Rightcont'
const Page1cont = (props) => {
  return (
    <div className='flex items-center justify-between gap-5 [h-90vh]'>
      <Leftcont />
      <Rightcont user={props.user}/>
    </div>
  )
}

export default Page1cont
