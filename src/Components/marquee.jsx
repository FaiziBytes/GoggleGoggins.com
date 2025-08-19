import React from 'react'
import Marquee from 'react-fast-marquee';
function MovingText() {
  return (
    <div className='overflow-hidden'>
      <Marquee pauseOnHover={true} className='text-white uppercase font-["archivoblack"] text-3xl tracking-wide'>
       Life is Movement is Life is Movement is Life is Movement is Life is Movement is Life is Movement is Life is Movement is Life is Movement is Life is Movement 
     
</Marquee>
<br />
<br />
    </div>
  )
}

export default MovingText;