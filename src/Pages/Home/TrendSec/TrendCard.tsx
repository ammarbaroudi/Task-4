interface TrendCardProps {
  title: string;
  price:string
  img: string;
  icon:any;
  location:string;

}
function TrendCard({title,price, img,icon,location}:TrendCardProps) {
  return (
    <div className="trend-card">
      <div className="img">
        <img src={img} />
      </div>
        <h2>{price}</h2>
        <h1>{title}</h1>
        <div className="location">
            
        <div className="icon">
            {icon}</div>
            <p>{location}</p>
            
            </div>
    </div>
  );
}

export default TrendCard;
