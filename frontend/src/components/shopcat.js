import { useEffect } from "react"
import { useState } from "react"
import { Link, useSearchParams } from "react-router-dom"

export const Shopcat=()=>{

const [params]=useSearchParams()
const id=params.get("id")

const[catpro,setcatpro]=useState([])

useEffect(()=>{

    getproduct()
},[])

const getproduct=async()=>{

  const saveprodata=await fetch(`http://localhost:9000/api/cathomepro/${id}`,{
method:"get"

 })
 
 if(saveprodata){
    const data= await saveprodata.json()

    if(data.statuscode===1){
        alert("cathomepro fetched")
        setcatpro(data.allproduct)
    }
else{
    alert("cathomepro not fetched")
}

 }

}



return(

<>
<section className="page-banner">
<div className="container">
  <div className="row page-row">

   <div className="col-12 page-content">
    
    <h1>Shop</h1>
    <p><Link to={"/"}><span className="home-text">Home</span></Link>
      <i className="fa-solid fa-greater-than "></i> 
      Shop</p>
    
    </div> 

  </div>

</div>


</section>


{/* PRODUCT FORM: */}

<section className="shop-sec">


<div className="container">

<div className="row">


{/* map functionfor get method */}

{

catpro.map((item,index)=>(
<div className="col-lg-3 col-md-4 mb-4 col-6" key={index}>

  <div className="shop-card">



<img
src={`http://localhost:9000/${item.propic}`}
className="shop-img"

/> 


<div className="shop-info">
<p className="p-name"><b>{item.proname}</b></p>  
<p className="p-price"><i className="fa-solid fa-indian-rupee-sign shop-ruppee"></i><b>{Number(item.proprice).toLocaleString("en-IN")}</b></p>  

<Link to={`/shopdetail/?id=${item._id}`}>

<button>View Details
  <i className="fa-solid fa-arrow-right-long shop-rightarrow">
  </i></button>


</Link>

</div>
 

</div>


    </div>





))


}

</div>
</div>

</section>



</>



)




}