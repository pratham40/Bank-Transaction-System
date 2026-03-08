const mongoose = require("mongoose");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const accountSchema = new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:[  true,"User reference is required"],
        index:true,
    },

    status:{
        type:String,
        enum:{
            values:["active","closed","suspended"],
            message:"Status must be either active, closed, or suspended"
        },
        default:"active"
    },

    balance:{
        type:Number,
        default:0,
        min:[ 0,"Balance cannot be negative"]
    },

    balanceType:{
        type:String,
        default:"INR",
        required:[ true,"Balance type is required"],
    }
},{ timestamps:true });


accountSchema.index({ user: 1 }, { unique: true });

const Account = mongoose.model("Account",accountSchema);

module.exports = Account;