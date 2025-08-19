import React from 'react'

function Breakdown() {
  return (
    <div>
      <h1 className='tracking-wide uppercase font-["archivoblack"]
       text-5xl md:text-6xl text-center text-[#E2E2E2]'>
        The Breakdown
        </h1>
      <br />
      <br />
      <br />
      <div className='flex items-center justify-center'>
            <video src="/videos/breakdown.mp4" autoPlay muted loop></video>
      </div>
    </div>
  )
}

export default Breakdown;