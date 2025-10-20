import HeadOfSec from "../../../Components/HeadOfSec/HeadOfSec"
import "./Trend.css"
import TrendCard from "./TrendCard"
const properties = [
  {
    price: "$300000",
    title: "Luxury Apartment in California",
    address: "1901 Thornridge Cir. Shiloh, Hawaii 81063",
    img: "./assets/images/trend-1.png",
    icon:<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M11.7598 13.4307C13.4483 13.4307 14.8172 12.0338 14.8172 10.3107C14.8172 8.58755 13.4483 7.19067 11.7598 7.19067C10.0712 7.19067 8.70233 8.58755 8.70233 10.3107C8.70233 12.0338 10.0712 13.4307 11.7598 13.4307Z" stroke="#222222" stroke-width="1.5"/>
<path d="M3.54752 8.49037C5.47801 -0.169631 18.0507 -0.159631 19.9714 8.50037C21.0983 13.5804 18.0017 17.8804 15.2872 20.5404C13.3175 22.4804 10.2013 22.4804 8.22185 20.5404C5.5172 17.8804 2.42058 13.5704 3.54752 8.49037Z" stroke="#222222" stroke-width="1.5"/>
</svg>
    
  },
  {
    price: "$300000",
    title: "Luxury Apartment in California",
    address: "1901 Thornridge Cir. Shiloh, Hawaii 81063",
    img: "./assets/images/trend-2.png",
    icon:<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M11.7598 13.4307C13.4483 13.4307 14.8172 12.0338 14.8172 10.3107C14.8172 8.58755 13.4483 7.19067 11.7598 7.19067C10.0712 7.19067 8.70233 8.58755 8.70233 10.3107C8.70233 12.0338 10.0712 13.4307 11.7598 13.4307Z" stroke="#222222" stroke-width="1.5"/>
<path d="M3.54752 8.49037C5.47801 -0.169631 18.0507 -0.159631 19.9714 8.50037C21.0983 13.5804 18.0017 17.8804 15.2872 20.5404C13.3175 22.4804 10.2013 22.4804 8.22185 20.5404C5.5172 17.8804 2.42058 13.5704 3.54752 8.49037Z" stroke="#222222" stroke-width="1.5"/>
</svg>
    
  },
  {
    price: "$300000",
    title: "Luxury Apartment in California",
    address: "1901 Thornridge Cir. Shiloh, Hawaii 81063",
    img: "./assets/images/trend-3.png",
    icon:<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M11.7598 13.4307C13.4483 13.4307 14.8172 12.0338 14.8172 10.3107C14.8172 8.58755 13.4483 7.19067 11.7598 7.19067C10.0712 7.19067 8.70233 8.58755 8.70233 10.3107C8.70233 12.0338 10.0712 13.4307 11.7598 13.4307Z" stroke="#222222" stroke-width="1.5"/>
<path d="M3.54752 8.49037C5.47801 -0.169631 18.0507 -0.159631 19.9714 8.50037C21.0983 13.5804 18.0017 17.8804 15.2872 20.5404C13.3175 22.4804 10.2013 22.4804 8.22185 20.5404C5.5172 17.8804 2.42058 13.5704 3.54752 8.49037Z" stroke="#222222" stroke-width="1.5"/>
</svg>
    
  },
  {
    price: "$300000",
    title: "Luxury Apartment in California",
    address: "1901 Thornridge Cir. Shiloh, Hawaii 81063",
    img: "./assets/images/trend-4.png",
    icon:<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M11.7598 13.4307C13.4483 13.4307 14.8172 12.0338 14.8172 10.3107C14.8172 8.58755 13.4483 7.19067 11.7598 7.19067C10.0712 7.19067 8.70233 8.58755 8.70233 10.3107C8.70233 12.0338 10.0712 13.4307 11.7598 13.4307Z" stroke="#222222" stroke-width="1.5"/>
<path d="M3.54752 8.49037C5.47801 -0.169631 18.0507 -0.159631 19.9714 8.50037C21.0983 13.5804 18.0017 17.8804 15.2872 20.5404C13.3175 22.4804 10.2013 22.4804 8.22185 20.5404C5.5172 17.8804 2.42058 13.5704 3.54752 8.49037Z" stroke="#222222" stroke-width="1.5"/>
</svg>
    
  },
  {
    price: "$300000",
    title: "Luxury Apartment in California",
    address: "1901 Thornridge Cir. Shiloh, Hawaii 81063",
    img: "./assets/images/trend-5.png",
    icon:<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M11.7598 13.4307C13.4483 13.4307 14.8172 12.0338 14.8172 10.3107C14.8172 8.58755 13.4483 7.19067 11.7598 7.19067C10.0712 7.19067 8.70233 8.58755 8.70233 10.3107C8.70233 12.0338 10.0712 13.4307 11.7598 13.4307Z" stroke="#222222" stroke-width="1.5"/>
<path d="M3.54752 8.49037C5.47801 -0.169631 18.0507 -0.159631 19.9714 8.50037C21.0983 13.5804 18.0017 17.8804 15.2872 20.5404C13.3175 22.4804 10.2013 22.4804 8.22185 20.5404C5.5172 17.8804 2.42058 13.5704 3.54752 8.49037Z" stroke="#222222" stroke-width="1.5"/>
</svg>
    
  },
  {
    price: "$300000",
    title: "Luxury Apartment in California",
    address: "1901 Thornridge Cir. Shiloh, Hawaii 81063",
    img: "./assets/images/trend-6.png",
    icon:<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M11.7598 13.4307C13.4483 13.4307 14.8172 12.0338 14.8172 10.3107C14.8172 8.58755 13.4483 7.19067 11.7598 7.19067C10.0712 7.19067 8.70233 8.58755 8.70233 10.3107C8.70233 12.0338 10.0712 13.4307 11.7598 13.4307Z" stroke="#222222" stroke-width="1.5"/>
<path d="M3.54752 8.49037C5.47801 -0.169631 18.0507 -0.159631 19.9714 8.50037C21.0983 13.5804 18.0017 17.8804 15.2872 20.5404C13.3175 22.4804 10.2013 22.4804 8.22185 20.5404C5.5172 17.8804 2.42058 13.5704 3.54752 8.49037Z" stroke="#222222" stroke-width="1.5"/>
</svg>
    
  },
]

function Trend() {
  return (
    <section className="trendingSec">
      <HeadOfSec title="Most Trending" subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing eli"/>
        <div className="trend-container">

                {properties.map((properties, index) => (
            <TrendCard
              key={index}
              price={properties.price}
              title={properties.title}
              icon={properties.icon}
                img={properties.img}
                location={properties.address}
             
            />
          ))}
        </div>

    </section>
  )
}

export default Trend
