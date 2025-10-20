import { useState } from "react";
import HeadOfSec from "../../../Components/HeadOfSec/HeadOfSec";
import "./Deal.css"

interface DealItem {
  class: string;
  img: string[]; 
}

const DealData: DealItem[] = [
  {
    class: "Residential",
    img: [
        "./assets/images/Residential-3.png",
        "./assets/images/Residential-2.png",
        "./assets/images/Residential-1.png",
    ],
  },
  {
    class: "Commercial",
    img: [
      "./assets/images/trend-1.png",
      "./assets/images/trend-2.png",
      "./assets/images/trend-3.png",
    ],
  },
  {
    class: "Agriculture",
    img: [
      "./assets/images/Residential-2.png",
      "./assets/images/Residential-3.png",
      "./assets/images/Residential-1.png",
    ],
  },
  {
    class: "Industrial",
    img: [
      "./assets/images/trend-4.png",
      "./assets/images/trend-6.png",
      "./assets/images/trend-5.png",
    ],
  },
];


function Deal() {
  const [activeCategory, setActiveCategory] = useState<string>("Residential");

  const handleFilter = (category: string) => {
    setActiveCategory(category);
  };

  const filteredData =
    activeCategory === "all"
      ? DealData
      : DealData.filter((deal) => deal.class === activeCategory);

  return (
    <section className="DealSec">
      <HeadOfSec
        title="Best Real Estate Deals"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing eli"
      />

      <div className="Switcher-taps">
        <ul className="switcher">
          {["Residential", "Commercial", "Agriculture", "Industrial"].map(
            (category) => (
              <li
                key={category}
                className={activeCategory === category ? "active" : ""}
                onClick={() => handleFilter(category)}
              >
                {category} Property
              </li>
            )
          )}
        </ul>

        <div className="gallery-container" key={activeCategory}>
          {filteredData.map((item, index) => (
            <div key={index} className={`deal-box ${item.class}`}>
              <div className="deal-img-box">
                {item.img.map((imgSrc, i) => (
                  <div className="img" key={i}>
                <div className="imgDet">
                    <span>Featured</span>
                    <span>3D</span>
                </div>
                    <img src={imgSrc} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Deal;
