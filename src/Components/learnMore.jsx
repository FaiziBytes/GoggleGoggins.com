import React from 'react'

function learnMore() {
      return (
            <div className='flex  gap-10 flex-col items-center md:flex-row md:justify-center md:items-start pb-20'>
                  <div className='w-[80%] md:w-[40%]'>
                        <div>
                              <img className='w-full' src="/images/image1.jpeg" alt="this is an image" />
                        </div>
                  </div>
                  <div className='w-[80%] md:w-[40%]'>
                        <div className=''>
                              <h1 className='text-3xl md:text-6xl font-["ArchivoBlack"] text-white'>
                                    FASHION THAT STAYS ON YOUR FACE.</h1>
                              <p className='pt-4 md:pt-10 text-[17px] md:text-xl font-["poppins"] text-white'>
                                    Your eyes matter. But so does your style.
                                    That’s why we created a line of Goggle Glasses that stay
                                    put while protecting your eyeballs from the sun.
                                    So whether you're walking the red carpet,
                                    vibing out at Red Rocks or riding
                                    a red jet ski, you look
                                    and feel like a
                                    banger. </p>
                              <br />
                              <br />

                              <button className='hover:cursor-pointer bg-white px-10 py-3 font-["archivoblack"] rounded-4xl text-xl'>
                                    learn more
                              </button>
                        </div>
                  </div>
            </div>
      )
}

export default learnMore