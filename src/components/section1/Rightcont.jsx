import React from 'react'
import Card from './Card'

const Rightcont = (props) => {
  return (
    <div id='right' className='h-146 w-3/4 p-4 flex flex-nowrap overflow-x-auto gap-5 justify-between'>
      {
        props.user.map((elm) => {
            return <Card key={elm.id} {...elm}/>
        })
      }
    </div>
  )
}

export default Rightcont
