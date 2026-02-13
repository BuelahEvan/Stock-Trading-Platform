const mongoose = require("mongoose");
const { model } = mongoose;

const {holdingsSchema} = require("../schemas/holdingsSchema");

const holdingsModel=  model("holding",holdingsSchema);

module.exports={holdingsModel}


