const express = require("express");
const app = express();
const mongoose = require("mongoose");
const ejsmate = require("ejs-mate");
const methodoverride = require("method-override");
const Listing = require("./models/listing.js"); // make sure this file exists
const path = require("path");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError=require("./utils/ExpressError.js");
const MONGO_URL = "mongodb://127.0.0.1:27017/airbnb";
const {listingSchema}=require("./schema.js")
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodoverride("_method"));
app.engine("ejs", ejsmate);
app.use(express.static(path.join(__dirname, "/public")));

async function main() {
  await mongoose.connect(MONGO_URL);
}

main()
  .then(() => {
    console.log("✅ connected to db");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });

app.get("/", (req, res) => {
  res.send("hello");
});


const validateListing=(req,res,next)=>{
  let{error}=listingSchema.validate(req.body);
  if(error){

    let errMsg=error.details.map((el)=>el.message).join(",");////to handle multiple error which are being separated by ","
    throw new ExpressError(400,errMsg);
  }
  else{
    next();
  }
}

// index
app.get("/listings", async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
});

// new
app.get("/listings/new", (req, res) => {
  res.render("listings/new.ejs");
});

// create
app.post("/listings",validateListing,
   wrapAsync(async (req, res) => {

const newListing=new Listing(req.body.listing)
  await newListing.save();
  res.redirect("/listings");
}));

// edit
app.get("/listings/:id/edit", wrapAsync(async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/edit.ejs", { listing });
}));

// update
app.put("/listings/:id",validateListing,
   wrapAsync(async (req, res) => {

 
 
  let { id } = req.params;
  await Listing.findByIdAndUpdate(id, { ...req.body.listing }); //// reconstruct the body
  res.redirect(`/listings/${id}`);
}));

// delete
app.delete("/listings/:id", wrapAsync(async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndDelete(id);
  res.redirect("/listings");
}));

// show
app.get("/listings/:id", wrapAsync(async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/show.ejs", { listing });
}));





// error handler
app.use((err, req, res, next) => {

  let{statusCode,message}=err;
  //res.status(statusCode).send(message);
res.render("error", { message }); // ✅

});

app.listen(8000, () => {
  console.log("🚀 Listening on port 8000");
});  