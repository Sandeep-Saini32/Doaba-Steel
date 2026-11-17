import { useEffect, useState } from "react"
import { Link, useLocation, useSearchParams } from "react-router-dom"

export const Checkout=()=>{

const [params]=useSearchParams()
const id=params.get("id")

const location=useLocation()
const {cart,finaltotal}=location.state||{}


const[savecart,setsavecart]=useState([])

// for adding details in checkout & saving in invoice
const[ordername,setordername]=useState("")
const[orderemail,setorderemail]=useState("")
const[orderphone,setorderphone]=useState("")
const[orderaddress,setorderaddress]=useState("")
const[ordercity,setordercity]=useState("")
const[orderstate,setorderstate]=useState("")
const[orderpin,setorderpin]=useState("")

const[paymentmethod,setpaymentmethod]=useState("")
const[ordernum,setordernum]=useState("")

const selectedpayment=(method)=>{
   setpaymentmethod(method)
    
}

 useEffect(()=>{
   cartget()
   orderid()
 },[])


const cartget=async()=>{

const cartdata=await fetch(`http://localhost:9000/api/getcart/${id}`,{
method: "get"

})


if(cartdata){

  const cartanswer=await cartdata.json()
  console.log(cartanswer)

  if(cartanswer.statuscode===1){
// alert("cart data fetched")

     setsavecart(cartanswer.allcartdata)   

}

else{
  alert("cart data not fetched")
}

}


else{
  alert("cart error")
}
}


// SAVING CHECKOUT INFO:


const savecheckout=async()=>{

   const items=cart.map(item=>({
pname:item.shopname,
pimage:item.shoppic,
tprice: item.shopprice,
tqnt:item.shopqunt

   })) 

const checkdata={ordername,orderemail,orderphone,orderaddress,
    ordercity,orderstate,orderpin,paymentmethod,cartdata:items,finaltotal,ordernum}


const checkresult= await fetch(`http://localhost:9000/api/savecheckdata/${id}`,{
method:"post",
body:JSON.stringify(checkdata),
headers:{
    "content-type":"application/json;charset=UTF-8"
}

})


if(checkresult.ok){
const checkres= await checkresult.json()
if(checkres.statuscode===1){

alert("checkout detail saved and order will be dilivered ,order id:"+ ordernum)

}

else{

    alert("checkout detail not saved")

}

}
else{
    alert("checkout error")
}


}


const orderid=()=>{

let a=Math.random()*10000

a=Math.floor(a)
setordernum("OID#"+a)

}



return(



 <>

<section className="page-banner">
<div className="container">
  <div className="row page-row">

   <div className="col-12 page-content">
    
    <h1>Checkout</h1>
    <p><Link to={"/"}><span className="home-text">Home</span></Link>
      <i className="fa-solid fa-greater-than "></i> 
      Checkout</p>
    
    </div> 

  </div>

</div>

</section>


{/* BILLING LIST: */}

<section className="billing-sec">

<div className="container">


<div className="row billing-formrow ">


{/* LEFT SIDE : DETAILS */}
<div className="col-md-8 billing-leftform">

<form>

<div className="billing-table">

<h3>Billing Details</h3>


<div className="row mt-3">


<div className=" col-sm-6 ">
    <label>
    <b className="name-text">
      Full Name  
    </b><br/>
    <input className="name-box" type="text"
     placeholder="Enter your full name"
     value={ordername}
     onChange={(e)=>setordername(e.target.value)}></input>

</label>
</div>


<div className=" col-sm-6 email-box">
    <label>
    <b>
     Email Address  
    </b><br/>
    <input type="email" placeholder="Enter your email address"
        value={orderemail}
    onChange={(e) => setorderemail(e.target.value)}></input>

</label>


</div>


<div className="col-sm-12 phone-box">
    <label>
    <b>
    Phone Number
    </b><br/>
    <input type="tel" 
    placeholder="Enter your phone number"
    maxLength={10}
        value={orderphone}
    onChange={(e) => setorderphone(e.target.value)}></input>

</label>

</div>



<div className="col-12 homeadd-box">
    <label>
    <b>
    Address
    </b><br/>
   <textarea onChange={(e)=>setorderaddress(e.target.value)}
    
     placeholder="Enter your full address"

   />
  
</label>


</div>


<div className="row city-row">

<div className="col-4 city-box">
    <label>
    <b>
    City
    </b><br/>
    <input type="text" 
    placeholder="Enter your city"
        value={ordercity}
    onChange={(e) => setordercity(e.target.value)}></input>

</label>

</div>


<div className="col-4 state-box">
    <label>
    <b>
    State
    </b><br/>
    <input type="text" placeholder="Enter your state"
        value={orderstate}
    onChange={(e) => setorderstate(e.target.value)}></input>

</label>

</div>


<div className="col-4 pin-box">
    <label>
    <b>
    PIN code
    </b><br/>
    <input type="text" placeholder="Enter PIN code"
        value={orderpin}
    onChange={(e) => setorderpin(e.target.value)}></input>

</label>

</div>
</div>


{/* PAYMENT METHOD: */}

<div className="row mt-1">
<h4 className="method-head"> Choose Payment Method :</h4>

<div className="payopt mt-2">
<div className="col-lg-4 col-12">
               <label className={`cod-opt ${paymentmethod === "COD" ? "click-paytype" : ""}`}
                          onClick={()=>selectedpayment("COD")}>

                         <span className="truck-emoji"><i class="fa-solid fa-truck"></i></span>

                    <div className="cod-text">
                      <h6>Cash on Delivery
                      <p>Pay at your doorstep</p> 
                      </h6>
                     
                    </div>

                  </label>
    </div>




<div className="col-lg-4 col-12">
                <label className={`cod-opt ${paymentmethod === "UPI" ? "click-paytype" : ""}`}
                onClick={()=>selectedpayment("UPI")}>

                         <img className="upi-sign" src="/images/checkupi-sign.png"></img>

                    <div className="cod-text">
                      <h6>UPI
                      <p>Pay using UPI</p> 
                      </h6>
                     
                    </div>

                  </label>
    </div>


<div className="col-lg-4 col-12">
                <label className={`cod-opt ${paymentmethod === "CARD" ? "click-paytype" : ""}`}
                onClick={()=>selectedpayment("CARD")}>

               <span className="truck-emoji"><i class="fa-regular fa-credit-card"></i></span>

                    <div className="cod-text">
                      <h6>Card
                      <p>Debit / Credit Card</p> 
                      </h6>
                     
                    </div>

                  </label>
    </div>

</div>


</div>



</div>


</div>
</form>


</div>



{/* RIGHT SIDE : ORDER SUMMARY */}

<div className="col-md-4 right-summ">

<div className="right-check">
<h3>Order Summary</h3>

<table className="right-table">
    <tbody>

        {/* PRODUCT DETAILS */}

        {
            savecart.map((item, index) => (

                <tr key={item._id} className="right-sumdata">

                    <td className="checkimg-cell">
                        <img
                            className="checkimg"
                            src={`http://localhost:9000/${item.shoppic}`}
                            alt={item.shopname}
                        />
                    </td>

                    <td className="checkinfo-cell">

                        <h6><b>{item.shopname}</b></h6>

                        <p className="rightcheck-p">
                            <b>₹{item.shopprice}</b>

                            <span className="right-qunt">
                                x {item.shopqunt}
                            </span>
                        </p>

                    </td>

                    <td className="checkprice-cell">

                        <p className="check-ttprice">
                            ₹{Number(
                                item.shopprice * item.shopqunt
                            ).toLocaleString("en-IN")}
                        </p>

                    </td>

                </tr>

            ))
        }


        {/* SUBTOTAL */}

        {/* <tr className="summary-row">

            <td colSpan="2" className="order-sub">
                Subtotal
            </td>

            <td className="order-subvalue">
                ₹{finaltotal?.toLocaleString("en-IN")}
            </td>

        </tr> */}


        {/* SHIPPING */}

        <tr className="shipping-row">

            <td colSpan="2" className="order-ship">
                Shipping
            </td>

            <td className="ship-value">
                Free
            </td>

        </tr>


        {/* TOTAL AMOUNT */}

        <tr className="orderamount-row">

            <td colSpan="2" className="order-amounttext">
                <b>Total Amount</b>
            </td>

            <td className="order-amount">

                <b>
                    ₹{finaltotal?.toLocaleString("en-IN")}
                </b>

            </td>

        </tr>

    </tbody>
</table>

{/* <div>

<div className="order-subinfo">
  <p>Subtotal<span><i class="fa-solid fa-indian-rupee-sign"></i>12,345</span></p>
</div>


</div> */}




<div className="order-btn">
  <button onClick={savecheckout}>Place Order</button>
</div>



</div>



</div>



</div>



</div>


</section>


</>   



)


}