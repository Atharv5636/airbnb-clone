const mongoose=require("mongoose")
const initData=require("./data.js")
const Listing = require("../models/listing.js")
const MONGO_URL = "mongodb://127.0.0.1:27017/airbnb";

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
 const initDB=async()=>{
    await Listing.deleteMany({});
     await Listing.insertMany(initData.data);
  console.log("The data is initialized");
  
 }
 initDB();