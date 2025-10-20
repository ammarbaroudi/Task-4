
import Deal from "./DealSec/Deal"
import DreamHouse from "./DreamHouse/DreamHouse"
import HeroSec from "./HeroSec/Hero"
import HowItWorks from "./HowItWorks/HowItWorks"
import Trend from "./TrendSec/Trend"

function Home() {
  return (
   <>
      <HeroSec 
      title="Discover a place you will love to live"
      description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae sit est quisque."
      />

    <HowItWorks/>  
    <DreamHouse/>   
    <Trend/>
    <Deal/>
      </>
    
  )
}

export default Home
