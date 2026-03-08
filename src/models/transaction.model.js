const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({

    fromAccount:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Account",
        required:[  true,"From account reference is required"],
    },

    toAccount:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Account",
        required:[  true,"To account reference is required"],
    },

    status:{
        type:String,
        enum:{
            values:["pending","completed","failed","reversed"],
            message:"Status must be either pending, completed, or failed"
        },
        default:"pending"
    },

    amount:{
        type:Number,
        required:[ true,"Amount is required"],
        min:[ 0.01,"Amount must be at least 0.01"]
    },

    idempotencyKey:{
        type:String,
        required:[ true,"Idempotency key is required to prevent duplicate transactions "],
        unique:[ true,"Idempotency key must be unique"],
        index:true
    }


},{ timestamps:true });


transactionSchema.index({ fromAccount: 1, toAccount: 1 });

const Transaction = mongoose.model("Transaction",transactionSchema);

module.exports = Transaction;