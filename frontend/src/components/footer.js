import { Link } from "react-router-dom"

export const Footer=()=>{

return(
<>
<section className="footer-sec">

  <footer>
<div className="container-fluid">

<div className="row pt-4 footerdesktop-row">

{/* 1st colunm */}
<div className="col-md-3 col-sm-6">

<div className="footer-contact">
  <h4>Contact Us</h4>

<ul>
<li>  
    <i class="fa-solid fa-location-dot"></i> Punjab, Ludhiana
</li>

<li>  
    <i class="fa-solid fa-phone"></i> +91 7986959230
</li>


<li>  
    <i class="fa-solid fa-phone"></i> +91 9988229335
</li>


<li>
    <i class="fa-solid fa-envelope"></i> info@doabasteel.com
</li>

</ul>

</div>
</div>



{/* 2nd colunm */}

<div className="col-md-3 col-sm-6">

<div className="footer-quick">
  <h4>Quick Links</h4>

<ul>
<li>  
    <Link className="quick-link" to={"/"}>Home</Link>
</li>


<li>  
     <Link className="quick-link" to={"shop"}>Shop</Link>
</li>


<li>  
     <Link className="quick-link" to={"about"}>About Us</Link>
</li>


<li>
     <Link className="quick-link" to={"contact"}>Contact Us</Link>
</li>

</ul>

</div>

</div>



{/* 3rd colunm */}

<div className="col-md-3 col-sm-6">

<div className="footer-services">
  <h4>Our Services</h4>

<ul>
<li>  
    Steel Gates
</li>

<li>  
  Doors & Windows
</li>


<li>  
    Grills & Ralings
</li>


<li>
    Custom Fabrication
</li>

</ul>

</div>

</div>


{/* 4th colunm */}
<div className="col-md-3 col-sm-6">

<div className="footer-services">
  <h4>Other Information</h4>

<ul>
<li>  
 <i class="fa-solid fa-file"></i> Terms & Condition
</li>

<li>  
<i class="fa-solid fa-shield"></i> Privay Policy
</li>


<li>  
  <i class="fa-solid fa-arrow-left-long"></i> Return & Refunds
</li>


<li>
    <i class="fa-solid fa-circle-question"></i> Help & FAQs
</li>

</ul>

</div>

</div>


</div>



{/* Footer logo */}


<div className="logo-row">


<div className=" media-icons">
  <i class="fa-brands fa-instagram"></i>

<i class="fa-brands fa-facebook-f"></i>

<i class="fa-brands fa-youtube"></i>

<i class="fa-brands fa-whatsapp"></i>
</div>



<div className="payment-icons">
<h5>
  Payment:
</h5>


  <img src="/images/cart-visa-logo.jpg"></img>
<img src="/images/cart-circle-logo.jpg"></img>
<img src="/images/upi-logo.jpg"></img>
<img src="/images/cart-codlogo.png"></img>



</div>


<div className="logo-help">
  <p>Help & FAQs | Factory</p>
</div>


</div>


<div className="right-action">
  <p>
  <i class="fa-regular fa-copyright"></i>
  2026 Doaba Steel Fabricatores & Works. All Rights Reserverd.
  </p>
</div>






{/* footer mobile: */}
<div className="footer-mobile">


        <div className="mobile-head">

        <div className="head-data">
          <div>
            <i className="fa-solid fa-location-dot"></i>
            <span> Punjab, Ludhiana</span>
          </div>

          <span className="footer-divider">|</span>

          <div>
            <i className="fa-solid fa-phone"></i>
           <span> +91 7986959230</span>
          </div>
         
         </div>


          <div className="footer-email">
            <i className="fa-solid fa-envelope"></i>
           <span> info@doabasteel.com</span>       
           
          </div>

        </div>



<div className="mobilelogo-row">


<div className=" mobilemedia-icons">
  <i class="fa-brands fa-instagram"></i>

<i class="fa-brands fa-facebook-f"></i>

<i class="fa-brands fa-youtube"></i>

<i class="fa-brands fa-whatsapp"></i>
</div>



<div className="mobilepayment-icons">
<h5>
  Payment:
</h5>


  <img src="/images/cart-visa-logo.jpg"></img>
<img src="/images/cart-circle-logo.jpg"></img>
<img src="/images/upi-logo.jpg"></img>
<img src="/images/cart-codlogo.png"></img>



</div>

</div>


<div className="mobileright-action">
  <p>
  <i class="fa-regular fa-copyright"></i>
  2026 Doaba Steel Fabricatores & Works. All Rights Reserverd.
  </p>
</div>



</div>





</div>


</footer>
</section>
</>


)





}