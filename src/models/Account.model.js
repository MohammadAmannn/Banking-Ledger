const mongoose = require("mongoose");
const ledgerModel=require("../models/ledger.model")

/** * Account Schema
 *
 * Represents a user's account in the system.
 * Each account is linked to a user and can have additional fields like balance, transactions, etc.
 * This schema can be expanded in the future to include more features related to user accounts.
 */

const accountSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "User is required"],
        index: true
    },
    status: {
        type: String,
        enum: {
            values: ["active", "inactive", "suspended", "closed"],
            message: "Status must be one of active, inactive, suspended, or closed",
        },
        default: "active"
    },
    currency: {
        type: String,
        required: [true, "Currency is required"],

        default: "INR"
    },

},
    {
        timestamps: true
    })

    accountSchema.index({user: 1,status: 1})// Compound index to optimize queries by user and status   

    accountSchema.methods.getBalance = async function () {
        
    }
     

// Create and export the Account model Account is name of the collection in MongoDB and accountSchema is the schema we defined above
const AccountModel = mongoose.model("Account", accountSchema);
module.exports = AccountModel;