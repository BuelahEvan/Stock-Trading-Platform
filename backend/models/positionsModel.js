// import { model } from "mongoose";

// const {positionsSchema} = require("../schemas/positionsSchema");

// const positionsModel = model("position",positionsSchema);

// module.exports={positionsModel};




const mongoose = require("mongoose");

const positionsSchema = require("../schemas/positionsSchema");

const positionsModel = mongoose.model("Position", positionsSchema);

module.exports = { positionsModel };

