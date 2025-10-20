import React from "react";

import "./Hero.css";
import locationIcon from "/assets/images/location.png";
import dollarIcon from "/assets/images/dollar.png";
import houseIcon from "/assets/images/house.png";

interface HeroCard {
  icon: string;
  title: string;
  description: string;
}

interface HeroProps {
  title: string;
  description: string;
 
}

const herocont: HeroCard[] = [
  {
    icon: locationIcon,
    title: "Location",
    description: "Ahmedabad, India",
  },
  {
    icon: dollarIcon,
    title: "Price",
    description: "$1000 - $10,000",
  },
  {
    icon: houseIcon,
    title: "Type of Property",
    description: "Apartment",
  },
];

const Hero: React.FC<HeroProps> = ({title,description}:HeroProps) => {
  return (
    <div
      className="hero"
    >
        <div className="desc-sec">

      <h1 className="title">{title}</h1>
      <p className="desc">{description}</p>
        </div>

      <div className="cards">
        {herocont.map((cont, index) => (
          <div className="card" key={index}>
            <div className="img">
              <img src={cont.icon} alt={`${cont.title} icon`} />
            </div>
            <div className="card-text">


              <h2>{cont.title}</h2>
              <p>{cont.description}</p>
        
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hero;
