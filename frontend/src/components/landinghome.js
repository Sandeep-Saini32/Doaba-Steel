import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

export const Landinghome=()=>{

// getting categories
const [getcat,setgetcat]=useState([])

// for latest featured collection
const[latestpro,setlatestpro]=useState([])


// for getting latest featured collection
const[ralinghome,setralinghome]=useState([])


useEffect(()=>{
  getralingpro()
},[])



useEffect(()=>{
getcategory()

},[])


useEffect(()=>{
getlatestproduct()

},[])



// getting categories
const getcategory=async()=>{

const savecatdata= await fetch("http://localhost:9000/api/getsavecat",{
method:"get"

})

if(savecatdata){

  const catdata= await savecatdata.json()
  
  if(catdata.statuscode===1){
// alert("category fetched")
setgetcat(catdata.allcategory)

}
else{
  alert(" category not fetched")
}

}

}



// for getting latest featured collection

const getlatestproduct=async()=>{


const getlatestprodata=await fetch("http://localhost:9000/api/getlatestpro",{
method:"get",


})

if(getlatestprodata){
  const latestdata= await getlatestprodata.json()

  if(latestdata.statuscode===1){
    // alert("latest product fetched")
    setlatestpro(latestdata.allproduct)
  }

 else{
  alert("latest product not fetched")
 } 

}


}




// for getting raling collection

const getralingpro=async()=>{


const getralingprodata=await fetch("http://localhost:9000/api/getraling",{
method:"get"

})

if(getralingprodata){


  const data= await getralingprodata.json()

  if(data.statuscode===1){
    // alert("raling product fetched")
    setralinghome(data.allproduct)
  }

else{
  alert("raling product not fetched")
}


}



}












// const getproduct=async()=>{

//     const saveprodata=await fetch("http://localhost:9000/api/getsavepro",{
// method:"get"


//     })

//   if(saveprodata){

//     const data= await saveprodata.json()

// if(data.statuscode===1){
//     // alert("product fetched")
//     setsavepro(data.allproduct)
// }

// else{
//     alert("product not fetched")
// }

//   }  

// }










return(
<>

{/* BANNER STARTED */}
<section className="landing-banner">

<div className="container">

  <div className="row banner-row">


<div className="col-md-6">

<img src="/images/welding-banner.jpg" className="bannerimg"></img>

</div>


<div className="col-md-6  banner-text">


<div className="banner-content">

<h1>STONGER STEEL,<br/>
<span className="banner-subtitle">STONGER FUTURE</span>
</h1>

<p>
We specialize in high-quality steel fabrication,
welding works, gates, grills, doors, windows,
railings and custom metal solutions.
</p>
</div>


<div className="banner-btn">

<button>VIEW PRODUCTS <i class="fa-solid fa-arrow-right"></i></button>
<button>CONTACT US <i class="fa-solid fa-arrow-right"></i></button>
</div>


</div>



  </div>



</div>

</section>





{/* BANNER ICONS: */}

<section className="banner-icon-sec">

<div className="container">
  <div className="row">

    <div className="col-lg-3 col-sm-6 col-6 banner-icon">
      <h1><i className="fa-solid fa-screwdriver-wrench"></i></h1>
      <p><b>Custom Fabrication</b><br/>
      as per your requirement
      </p>
    </div>


 <div className="col-lg-3  col-sm-6 col-6 banner-icon">
      <h1><i class="fa-solid fa-shield"></i></h1>
      <p><b>Strong & Durable</b><br/>
     Built to last for years 
      </p>
    </div>



 <div className="col-lg-3  col-sm-6 col-6 banner-icon">
      <h1><i className="fa-solid fa-layer-group"></i></h1>
      <p><b>Quality Materials</b><br/>
     Premium steel used
      </p>
    </div>




    
 <div className="col-lg-3  col-sm-6 col-6 banner-icon">
      <h1><i className="fa-solid fa-truck"></i></h1>
      <p><b>On-Time Delivery</b><br/>
     Your project, our priority
      </p>
    </div>



  </div>

</div>

</section>









{/* CATEGORY img ROW: */}

<section className="cat-sec">

  <div className="container">

<div className="row">

  <div className="col-12 text-white heading-text">
<p className="capital-heading">EXPLOUR OUR RANGE</p>  
<h2><b>Shop by Category</b></h2>
<p className="heading-pera">Find the perfect steel products for your home,office or industrial space.</p>

  </div>

</div>


<div className="row gx-5 home-cat-row">

{
getcat.map((item,index)=>(


<div className="col-sm-3 col-6 home-categories" key={index}>

<Link to={`/shopcat/?id=${item._id}`} className="catlink">
<div>
  <img
src={`http://localhost:9000/${item.catpic}`}
className="home-cat-img"
/>

<p>{item.catname}</p> 
  </div> 
</Link>

 </div>





))


}



</div>


  </div>


</section>



{/* Featured products */}

<section className="featured-sec"> 

<div className="container">

<div className="row">

  <div className="col-12 text-white heading-text">
<p className="capital-heading">EXPLOUR OUR DESIGNS</p>  
<h2><b>Our Featured Collection</b></h2>
<p className="heading-pera">Discover our quality steel products, designed for strength and durability.</p>

  </div>

{
latestpro.map((item,index)=>(
<div className="col-md-3  mb-4 col-6" key={index}>

  <div className="homeshop-card">

<img
src={`http://localhost:9000/${item.propic}`}
className="homeshop-img"

/> 

<div className="homeshop-info">
<p className="homep-name"><b>{item.proname}</b></p>  
<p className="homep-price"><i className="fa-solid fa-indian-rupee-sign shop-ruppee"></i><b>{Number(item.proprice).toLocaleString("en-IN")}</b></p>  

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




{/* Recent products */}

<section className="recent-sec"> 

<div className="container">

<div className="row">

  <div className="col-12 text-white heading-text">
<p className="capital-heading">BUIT WITH QUALITY</p>  
<h2><b>Our Recent Projects</b></h2>
<p className="heading-pera">Explore our latest steel fabrication projects, crafted with quality and durability.</p>

  </div>


<div className="col-md-3  mb-4 col-6">

  <div className="recentshop-card">

<img src="/images/modern-maingate.jpg" className="recentshop-img"></img>

<div className="recentshop-info">
<p className="recentp-name"><b>Modern Main Gate</b></p>  


</div>
 
</div>
 </div>



<div className="col-md-3  mb-4 col-6">

  <div className="recentshop-card">

<img src="/images/recent-window.jpg" className="recentshop-img"></img>

<div className="recentshop-info">
<p className="recentp-name"><b>Window Fabrication</b></p>  
</div>
 
</div>
 </div>



<div className="col-md-3  mb-4 col-6">

  <div className="recentshop-card">

<img src="/images/recent-grill.jpg" className="recentshop-img"></img>

<div className="recentshop-info">
<p className="recentp-name"><b>Balcony Raling</b></p>  
</div>
 
</div>
 </div>




<div className="col-md-3  mb-4 col-6">

  <div className="recentshop-card">

<img src="/images/recent-doorwork.jpg" className="recentshop-img"></img>

<div className="recentshop-info">
<p className="recentp-name"><b>Door Frame Work</b></p>  
</div>
 
</div>
 </div>



</div>

</div>

</section>



{/* 
ABOUT DOABA COMPANY: */}


<section className="home-aboutsec">
<div className="container">

<div className="row pt-5">

<div className="col-md-6">

  <img src="/images/home-guyswelding.jpg" className="gateweldingimg">
  </img>

</div>



<div className="col-md-6 mt-3 company-rightpera">

<div className="company-heading">
  <p>ABOUT OUR COMPANY</p>
  <h2>About <b className="company-name">Doaba Steel</b></h2>
</div>


<div className="company-pera">
  
  <p>
Doaba Steel Fabricators & Works specializes in high-quality steel fabrication, welding and customized metal solutions.
We manufacture stylish gates, doors, windows and railings to suit your needs.
</p>

<p>
  We focus on durable materials, precise workmanship and customer satisfaction to deliver products that stand the test of time.
</p>


</div>

<Link to={"/about"}>
<div className="company-know">
  
  <button>Know More
     <i className="fa-solid fa-arrow-right-long"></i>
  </button>
</div>

</Link>


</div>



</div>



</div>


</section>



{/* Raling collections */}

<section className="featured-sec"> 

<div className="container">

<div className="row pt-5">

  <div className="col-12 text-white heading-text">
<p className="capital-heading">EXPLOUR OUR DESIGNS</p>  
<h2><b>Steel Ralings Collection</b></h2>
<p className="heading-pera">Stylish and durable railing designs for modern spaces.</p>

  </div>

{
ralinghome.map((item,index)=>(
<div className="col-md-3  mb-4 col-6" key={index}>

  <div className="homeshop-card">

<img
src={`http://localhost:9000/${item.propic}`}
className="homeshop-img"

/> 

<div className="homeshop-info">
<p className="homep-name"><b>{item.proname}</b></p>  
<p className="homep-price"><i className="fa-solid fa-indian-rupee-sign shop-ruppee"></i><b>{Number(item.proprice).toLocaleString("en-IN")}</b></p>  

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



{/* CUSTOMER FEEDBACK */}

<section className="feedback-sec">
  <div className="container">
    <div className="row pt-4 pb-4 review-row">
  
  <div className="col-12 text-white heading-text">
<p className="capital-heading">CUSTOMER FEEDBACK</p>  
<h2><b>What Our Customers Says</b></h2>
<p className="heading-pera">Trusted by our customers for quality and craftsmanship.</p>

  </div>

<div className="col-sm-6 mt-5">
 
 <div className="review-users">
   <p>"Excellent quality and finishing. Very satisfied with the work."</p>
  
  <h6 className="review-username"> <i class="fa-solid fa-user review-userfont"></i><b> Vivek Kumar </b>
  <i className="fa-solid fa-star review-star"></i> <i className="fa-solid fa-star review-star"></i> <i className="fa-solid fa-star review-star"></i>  <i className="fa-solid fa-star review-star"></i> <i className="fa-solid fa-star review-star"></i>
  
  </h6>

 </div>

</div>



<div className="col-sm-6 mt-5">
 
 <div className="review-users">
   <p>"Good workmanship and timely completion of the project."</p>
 
  <h6 className="review-username"> <i class="fa-solid fa-user review-userfont"></i><b> Manpreet Singh </b>
  <i className="fa-solid fa-star review-star"></i> <i className="fa-solid fa-star review-star"></i> <i className="fa-solid fa-star review-star"></i>  <i className="fa-solid fa-star review-star"></i> <i className="fa-solid fa-star review-star"></i>
  
  </h6>

 </div>

</div>




    </div>


  </div>




</section>









</>

)


}