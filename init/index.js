const mongoose = require("mongoose");
const initdata = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = ("mongodb://127.0.0.1:27017/wanderlust");

main()
  .then(() =>{
    console.log("connected to DB");
  })
  .catch((err) =>{
    console.log(err);
  });

  async function main(){
    await mongoose.connect(MONGO_URL);
  }

  const initDB = async () =>{
    await Listing.deleteMany({});
    initdata.data = initdata.data.map((obj)=>({...obj, owner: "6b22b79a3bc0db685f834545",
      geometry:{
        type: "Point",
        coordinates :[79.0882, 211458]
      }

    }));
    await Listing.insertMany(initdata.data);
    console.log("data was initialized");
  };

  initDB();