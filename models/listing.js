const mongoose=require("mongoose")
const Schema=mongoose.Schema;


const listingSchema=new Schema({
    title:{
        type:String,
        required:true,

    },
    description:String,
   image: {
  filename: {
    type: String,
    default: "listingimage"
  },
  url: {
    type: String,
    default: "https://plus.unsplash.com/premium_photo-1664474619075-644dd191935f"
  }
}
,
    price:Number,
    location:String,
    country:String,

})

const Listing=mongoose.model("Listing",listingSchema);
module.exports=Listing;