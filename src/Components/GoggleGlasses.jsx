import React from 'react'

function GoggleGlasses() {
      return (
            <div className='px-10 sm:px-27  py-30 block md:flex gap-13 '>
                  <div className='md:w-[50%] w-[100%]'>
                        <picture >
                              <img src="/images/glasses2.jpg" alt="" />
                        </picture>
                  </div>
                  <div className='w-[100%] md:w-[50%]'>
                        <h1 className='font-["ArchivoBlack"] text-2xl md:text-6xl md:leading-18 leading-10  text-[#E2E2E2]'>NOT GOGGLES. NOT GLASSES. GOGGLE GLASSES.</h1>
                        <p  className='font-["poppins-Black"] text-xl leading-8 pt-8 text-white'>
                              As humans, the ability to change is our greatest strength.
                              To become simpatico with the demands of our environment.
                              Walton Goggins Goggle Glasses are designed to do the same,
                              with a modular 10-in-1 customization system, complete with
                              adjustable strap,
                              foam inserts, and interchangeable arms to fit every face.
                        </p>
                        <button className='hover:cursor-pointer bg-white text-black font-["ArchivoBlack"] px-14 mt-10 rounded-4xl py-4'>
                              Learn More
                        </button>
                  </div>
            </div>
      )
}

export default GoggleGlasses;