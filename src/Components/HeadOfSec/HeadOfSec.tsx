import"./HeadOfSec.css"
interface Headitem{
title:string;
subtitle:string;

}

const HeadOfSec = ({title,subtitle}:Headitem) => {
  return (
 <div className="headOfsec">
<h2>{title}</h2>
<p>{subtitle}</p>
 </div>
  )
}

export default HeadOfSec
