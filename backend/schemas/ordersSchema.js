// import { Schema } from "mongoose";

// const ordersSchema = new Schema({
//     name :String,
//     qty:Number,
//     price:Number,
//     mode:String
// });

// module.exports = {ordersSchema};

const mongoose = require("mongoose");

const ordersSchema = new mongoose.Schema({
  name: String,
  qty: Number,
  price: Number,
  mode: String,
});

module.exports = { ordersSchema };
