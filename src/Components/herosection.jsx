import React from 'react'
import { MdKeyboardArrowDown } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { IoMenu } from "react-icons/io5";

function Herosection() {
  return (
    <div className="relative ">
      {/* Background video */}
      <div className="bg-black h-[85vh] w-full absolute ">
        <video className="w-full h-full object-cover" src="/videos/goggins.mp4" autoPlay loop muted playsInline />
      </div>
      <div className='w-full h-full absolute z-10'>
        <div className='
        text-white
        max-w-[100%] 
        md:max-w-[78%] 
        mx-auto
        h-[74vh] 
        font-["ArchivoBlack"]
        
         '>
          <div className='flex justify-between uppercase pt-8 px-8 md:px-0'>
          <div className='gap-8 tracking-wider hidden md:flex'>
            <p>Home</p>
            <p >Shop</p>
            <p>About</p>
          </div>
          <div className='visible md:hidden'>
            <IoMenu size={30}/>
          </div>
          <div className='flex flex-col justify-start'>
            <img src="/images/logo.png" alt=""/>
          </div>
             <div className='flex gap-14'>
                  <p className='hidden md:block'>More</p>
                  <AiOutlineShoppingCart size={22}/>
                  <IoSearch size={20} className='hidden md:block'/>
             </div>
          </div>
          <div className='flex gap-4 flex-col items-center mt-[270px] sm:mt-[200px] md:mt-[17vw] '>
            <h1 className='text-center text-4xl md:text-5xl font-["ArchivoBlack"] '>
              STRAP IN. LOOK OUT.
            </h1>
            <button className='bg-white text-black uppercase font-["ArchivoBlack"] px-9 py-3 rounded-4xl'>
              Shop Now
            </button>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Herosection;




// import React from 'react'
// import { MdKeyboardArrowDown } from "react-icons/md";
// import { IoSearch } from "react-icons/io5";
// import { AiOutlineShoppingCart } from "react-icons/ai";
// function Herosection() {
//   return (
//     <div className='relative'>
//          <div className='bg-black h-[85vh] w-full absolute z-10'>
//             <video className='w-full h-full object-cover' src="/videos/goggins.mp4" autoPlay loop muted playsInline ></video>
//          </div>
//          <div className='relative pt-7 z-12 font-["archivo-Black"] text-[18px] text-white'>
//           <div className='flex justify-between items-center px-35 '>
//             <div className='flex gap-15 '>
//               <p className='hover:text-[#8B8C8C]  hover:cursor-pointer'>- Home</p>
//               <p className='hover:text-[#8B8C8C]  hover:cursor-pointer'>Shop </p>
//               <p className='hover:text-[#8B8C8C] hover:cursor-pointer'>About</p>
//             </div>
//             <div className='h-5'>
//               <img src="/images/logo.png" alt="" />
//             </div>
//             <div className='flex gap-15 items-center'>
//                <div className='flex items-center hover:text-[#8B8C8C] hover:cursor-pointer'>
//                 <p>More</p>
//                 <MdKeyboardArrowDown size={25}/>
//                </div>
//                <div className='flex gap-5'>
//                 <IoSearch size={20} className='hover:cursor-pointer hover:text-[#8B8C8C]'/>
//                  <AiOutlineShoppingCart className='hover:cursor-pointer hover:text-[#8B8C8C]' size={23}/>
//                 </div>
//             </div>
//           </div>
//           {/*text part */}
//           <div className='flex items-center flex-col justify-center gap-5 pt-70'>
//            <div>
//              <h1 className='text-6xl'>STRAP IN. LOOK OUT. </h1>
//            </div>
//            <div className='ml-18'>
//             <div className='w-fit rounded-4xl bg-white text-black px-10 py-3'>
//                <h4>Shop now</h4>
//             </div>
//            </div>
//           </div>
//          </div>
//     </div>
//   )
// }

// export default Herosection;



      {/* Centered text */}
      {/* <div className="absolute  md:left-35 md:right-35 z-10 text-white font-['archivoblack']">
        <nav className='w-full h-32 flex justify-between pt-5'>
          <div className='md:flex gap-10 hidden'>
            <p>Home</p>
            <p>Shop</p>
            <p>About</p>
          </div>
          <div className='md:hidden'>
            <IoMenu/>
          </div>
          {/*image section */}
          {/* <div>
            <img src="/images/logo.png" alt="" />
          </div>
          {/* text-section */}
      //     <div className='flex gap-10'>
      //       <div >
      //        <div className='flex items-center'>
      //           <p>More</p> 
      //         <MdKeyboardArrowDown size={20} />
      //        </div>
      //       </div>
      //       <div>
      //       <IoSearch size={20}/>
      //       </div>
      //       <AiOutlineShoppingCart size={20} />
            
      //     </div>
      //   </nav>
      // </div>
      // <div className='absolute left-35 right-35 z-20  h-[75vh] flex items-end justify-center  text-white font-["archivoblack"]'>
      //      <div className='w-fit '>
      //      <h1 className='text-5xl text-center'>STRAP IN. LOOK OUT.</h1>
      //      <br />
      //      <div className='flex justify-end w-100'>
      //       <button className='bg-white text-black rounded-4xl px-16 py-3'>
      //       Shop now
      //      </button>
      //      </div>
      //       </div>
      // </div> 
      
      //     */}
      // */} */}