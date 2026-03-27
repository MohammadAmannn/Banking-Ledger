const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
    fromaccount: {
        
    type:mongoose.Schema.Types.ObjectId,
    ref:"Account",
    required:[true,"Transaction must have a from account"],
    index:true

    },
    toaccount: {
        type:mongoose.Schema.Types.ObjectId,
        ref:"Account",
        required:[true,"Transaction must have a to account"],
        index:true
    
    },
    status: {
        type:String,
        enum:{
            values:["pending","completed","failed","Reversed"],
            message:"Status must be either pending, completed, failed or reversed"
         },
         default:"pending"
    },
    amount: {
        type:Number,
        required:[true,"Transaction must have an amount"],
        min:[0.01,"Transaction amount must be greater than 0"]

},
// The idempotency key is a unique identifier for the transaction that allows the system to recognize and ignore duplicate requests. This is important in cases where a client might retry a request due to network issues or timeouts, ensuring that the same transaction is not processed multiple times.
idempotencykey: {
    type:String,
    required:[true,"Transaction must have an idempotency key"],
    unique:true,
    index:true
},timestamps:true
    
})

const Transaction = mongoose.model("Transaction",transactionSchema);

module.exports = Transaction;