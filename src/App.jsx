
import Breakdown from './Components/breakdown';
import Follow_us from './Components/follow_us';
import GoggleGlasses from './Components/GoggleGlasses';
import Herosection from './Components/herosection';
import HeroVideo from './Components/heroVideo';
import LearnMore from './Components/learnMore';
import MovingText from './Components/marquee';

import TopNav from './Components/topnav';


function App() {
  return (
    <div className=''>
      <section className='h-[100vh]'>
              <TopNav/>
   <Herosection/>
      </section>
      <br />
      <MovingText/>
      <br /><br />
      <LearnMore/>
      <br /><br /><br />
      <HeroVideo/>
     
      <br /><br /><br /><br />
      <Breakdown/>
      <GoggleGlasses/>
     <Follow_us/>
    </div>
  )
}

export default App;

// Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
