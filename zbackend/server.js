const exprees=require("express")
const cors=require("cors")
const mongoose=require("mongoose")
const multer=require("multer")
const fs= require("fs")

const app=exprees()

app.use(cors())
app.use(exprees.json())
app.use("/uploads",exprees.static("uploads"))

const path = require("path")
const { type } = require("os")
// const { runInNewContext } = require("vm")



app.listen(9000,()=>{
    console.log("server running")
})

mongoose.connect("mongodb://127.0.0.1:27017/Doaba-steel-app")

.then(()=>{
    console.log("connected to db")
})

.catch(()=>{
    console.log("not connected to db")
})





// for signup

const signupSchema=mongoose.Schema({
name:String,
email:String,
pass:String,
cfpass:String,
role:{
    type:String,
    default:"user"
}

})

const signupmodel=mongoose.model("signup",signupSchema)

app.post("/api/signup",async(req,res)=>{

const saveuser=await signupmodel({
name:req.body.name,
email:req.body.email,
pass:req.body.pass,
cfpass:req.body.cfpass,


})

const sv= await saveuser.save()

if(sv){
res.send({statuscode:1})
console.log(sv)
}

else{
    res.send({statuscode:0})
}


})

// for login

app.post("/api/loginpage",async(req,res)=>{

const showuser=await signupmodel.findOne({email:req.body.loginem})


if(!showuser){
    res.send({
        statuscode:0
    })
}

if(showuser.pass===req.body.loginpass){

res.send({statuscode:1,

    id:showuser._id,
    name:showuser.name,
    email:showuser.email,
    pass:showuser.pass,
    role:showuser.role


})


}

else{
    res.send({statuscode:0})
}


})

// for image multer setup
let pic
const storage=multer.diskStorage({
destination: function(req,file,cb){
cb(null,"./uploads")
},
  filename: function (req, file, cb) {
    pic = Date.now() +file.originalname
    cb(null, file.fieldname + '-' +pic)
  }


})

const upload=multer({storage})

// saving product info
const productSchema=mongoose.Schema({

   procatid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "category"
    },    
procatname:String,    
proname:String,
prosize:String,
proprice:String,
prodetail:String,
propic:String,
addedon:{
    type:Date,
    default:Date.now
}

})

const productmodel=mongoose.model("product",productSchema)

app.post("/api/addproduct",
             upload.single("propic"),async(req,res)=>{

let pic

if(!req.file){
    pic="default.web"
}
else{
    pic=req.file.path
}


let newrecord= new productmodel({

procatid:req.body.procatid,  
procatname:req.body.procatname,    
proname:req.body.proname,
prosize:req.body.prosize,
proprice:req.body.proprice,
prodetail:req.body.prodetail,
propic:pic,
addedon: new Date()

})

let imgresult =await newrecord.save()
if(imgresult){
    res.send({statuscode:1})
}
else{
    res.send({statuscode:0})
}

})


// getting product
app.get("/api/getsavepro",async(req,res)=>{

    const savepro= await productmodel.find()

    if(savepro){
        res.send({statuscode:1,allproduct:savepro})
  console.log(savepro)
  
    }
    else{
        res.send({statuscode:0})
    }


})

// deleting product

app.delete("/api/deleteproduct/:id",async(req,res)=>{

const dellresult=await productmodel.deleteOne({_id:req.params.id})
console.log(dellresult)

if(dellresult.deletedCount===1){
    res.send({statuscode:1})
}

else{
    res.send({statuscode:0})
}

})


// update product
app.put("/api/proupdate/:id",upload.single("propic"),async(req,res)=>{

    if(!req.file){
pic=req.body.oldpic

 }

 else {

    pic = req.file.path;

    if (req.body.oldpic) {

        fs.unlink(req.body.oldpic, (error) => {

            if (error) {
                console.log("Image delete failed", error);
            }
            else {
                console.log("Old image deleted");
            }

        });

    }
}

const result = await productmodel.updateOne({_id:req.params.id},{

    $set:{
        procatname:req.body.procatname,
        proname:req.body.proname,
        prosize:req.body.prosize,
        proprice:req.body.proprice,
        prodetail:req.body.prodetail,
        propic:pic
    }

})

if(result.modifiedCount==1){
res.send({statuscode:1})

}

else{
    res.send({statuscode:0})
}
  
})




// saving category info

const catSchema=mongoose.Schema({
catname:String,
catpic:String,
cataddedon:String


})

const catmodel=mongoose.model("category",catSchema)

app.post("/api/addcategory",upload.single("catpic"),async(req,res)=>{


    if(!req.file){
    pic="default.web"
}
else{
    pic=req.file.path
}

let newrecord= new catmodel({
catname:req.body.catname,
catpic:pic,
cataddedon: new Date()

})

let catimg= await newrecord.save()
if(catimg){
    res.send({statuscode:1})
    console.log(req.body)
}
else{
    res.send({statuscode:0})
}

})


// getting caategory

app.get("/api/getsavecat",async(req,res)=>{

const getcat= await catmodel.find()

if(getcat){
    res.send({statuscode:1,allcategory:getcat})
    console.log(getcat)
}
else{
    res.send({statuscode:0})
}


})

// deleting category

app.delete("/api/deletecategory/:id",async(req,res)=>{

    const dellcatresult=await catmodel.deleteOne({_id:req.params.id})
    console.log(dellcatresult)

  if(dellcatresult.deletedCount===1){
    res.send({statuscode:1})
  }  
else{
    res.send({statuscode:0})
}


})

// update category

app.put("/api/updatecategory/:id",upload.single("catpic"),async(req,res)=>{

if(!req.file){
    pic=req.body.oldcatpic
}

else{
    pic=req.file.path

if(req.body.oldcatpic){

    fs.unlink(req.body.oldcatpic,(error)=>{

        if(error){
            console.log("catimg deleted failed",error)
        }

        else{
            console.log("old img deleted")
        }

    })

}

}

const catresult=await catmodel.updateOne({_id:req.params.id},{

$set:{

    catname:req.body.catname,
    catpic:pic,

}

})

if(catresult.modifiedCount==1){
    res.send({statuscode:1})
}

else{
    res.send({statuscode:0})
}

})


// for getting product deatil  on shopdetail page:

app.get("/api/getproductdetail/:id",async(req,res)=>{


  const getproductdetail=await productmodel.findOne({_id:req.params.id})

  if(getproductdetail){
    res.send({statuscode:1,alldata:getproductdetail})
console.log(getproductdetail)

  }


else{
    res.send({statuscode:0})
}  


})






// for saving cartdetails on prodeatil page:

const cartSchema= mongoose.Schema({
shoppic:String,    
shopname:String,
shopprice:Number,
shopqunt:Number,

})


const cartmodel= mongoose.model("cart",cartSchema)

app.post("/api/savecartinfo",async(req,res)=>{

const cartresult=cartmodel({
 
 shoppic:req.body.shoppic,   
shopname:req.body.shopname,
shopprice:req.body.shopprice,
shopqunt:req.body.shopqunt

})

const cresponse= await cartresult.save()

if(cresponse){
    res.send({statuscode:1})
}


else{
    res.send({statuscode:0})
}

})




// for getting savecart on cart page:

app.get("/api/getcart/:id",async(req,res)=>{


  const getproductdetail=await cartmodel.find()

  if(getproductdetail){
    res.send({statuscode:1,
        allcartdata:getproductdetail})
console.log(getproductdetail)

  }


else{
    res.send({statuscode:0})
}  


})


// for cart delete
app.delete("/api/delcart/:id",async(req,res)=>{

    const proid={_id:req.params.id}
 const delresult=await cartmodel.deleteOne({_id:req.params.id})
 console.log(proid)
 console.log(delresult)   
 if(delresult.deletedCount===1){
    res.send({statuscode:1})
 }   

else{
    res.send({statuscode:0})
}

})



// FOR CLEARING FULL CART:

app.delete("/api/clearcart",async(req,res)=>{

    try{

        const clearresult= await cartmodel.deleteMany({})
if(clearresult.deletedCount){
    res.send({statuscode:1})
}

else{
    res.send({statuscode:0})
}

}

catch(error){
    console.log(error)
res.send({statuscode:0})

}


})






// for updation in savecart:

app.put("/api/updatecart/:id",async(req,res)=>{
try{
    const id=req.params.id
const {shopqunt}=req.body

await cartmodel.findByIdAndUpdate(id,{shopqunt})

res.send({statuscode:1})

}
catch(error){
    console.log(error)
   res.send({statuscode:0}) 
}

})


const checkoutSchema=mongoose.Schema({

ordername:String,
orderemail:String,
orderphone:Number,
orderaddress:String,
ordercity:String,
orderstate:String,
orderpin:Number,
paymentmethod:String,
items:[{pname:String, pimage:String, tprice:Number, tqnt:String}],
finaltotal:Number,
ordernum:String


})


const checkoutmodel=mongoose.model("checkout",checkoutSchema)

app.post("/api/savecheckdata/:id",async(req,res)=>{

console.log(req.body.cartdata)

const checkresult= checkoutmodel({
ordername:req.body.ordername,
orderemail:req.body.orderemail,
orderphone:req.body.orderphone,
orderaddress:req.body.orderaddress,
ordercity:req.body.ordercity,
orderstate:req.body.orderstate,
orderpin:req.body.orderpin,
paymentmethod:req.body.paymentmethod,
finaltotal:req.body.finaltotal,
items:req.body.cartdata,
ordernum:req.body.ordernum

})

const checkresponse=await checkresult.save()

if(checkresponse){
    res.send({statuscode:1})
}
else{
    res.send({statuscode:0})
}


})




// HOME PAGE WORK now


// FOR GETTING PARTICULAR CATEGORY PRODUCTS on SHOP PAGE through home page:

app.get("/api/cathomepro/:id",async(req,res)=>{
const gethomepro= await productmodel.find({procatid:req.params.id})

if(gethomepro){
    res.send({statuscode:1,allproduct:gethomepro})
   console.log(gethomepro) 
}

else{
    res.send({statuscode:0})
}

})



// getting latest pro
app.get("/api/getlatestpro",async(req,res)=>{
const latestresult=await productmodel.find().sort({"addedon":-1}).limit(4)

if(latestresult){
    res.send({statuscode:1,allproduct:latestresult})
}

else{
    res.send({statuscode:0})
}


})



// getting raling home
app.get("/api/getraling",async(req,res)=>{
const ralingresult=await productmodel.find({procatid:"6a9af33de1f7341f2b43e034"}).limit(4)

if(ralingresult){
    res.send({statuscode:1,allproduct:ralingresult})
}


else{
    res.send({statuscode:0})
}


})