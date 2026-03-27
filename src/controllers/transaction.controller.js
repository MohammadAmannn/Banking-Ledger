const transactionmodel = require("../models/transaction.model");
const ledgerModel = require("../models/ledger.model");
const emailService = require("../services/Email.service");
const accountModel = require("../models/Account.model");

/**
 * Controller: Transaction Controller
 * create a new transaction for the authenticated user
 * The 10-step process:
 * 1. Validate input data (amount, recipient account)
 * 2.validate idempotency key (if provided)
 * 3. Check Account Status Of From Account and To Account
 * 4. Check if sender has sufficient balance
 * 5. Update sender's account balance (deduct amount)
 * 6. Update recipient's account balance (add amount)
 * 7. Update transaction record to "completed"
 * 8. Add entry to ledger for both accounts
 * 9. Handle errors and rollback if any step fails
 * 10. Return success response with transaction details
 
 */

async function createTranscationController(req, res) {
  /**
   * Step 1: Validate input data
   */
  const { fromAccount, toAccount, amount, idempotencyKey } = req.body; // Step 1: Validate input data
  !fromAccount || !toAccount || !amount || idempotencyKey
    ? res.status(400).json({
        success: false,
        message: "Missing required fields",
      })
    : null;
  const fromuserAccount = await accountModel.findOne({ _id: fromAccount }); // Step 2: Check if sender has sufficient balance
  const touserAccount = await accountModel.findOne({ _id: toAccount });
  if (!fromuserAccount || !touserAccount) {
    return res
      .status(404)
      .json({ success: false, message: "Account not found" });
  }

  /** Step 2: Validate idempotency key (if provided)
   * This is a simplified example. In a real application, you would check if the idempotency key has been used before to prevent duplicate transactions.
   */
  const existingTransaction = await transactionmodel.findOne({
    idempotencyKey: idempotencyKey,
  });
  if (existingTransaction) {
    if (existingTransaction.status === "completed") {
      return res.status(200).json({
        success: true,
        message: "Transaction already completed",
        transaction: existingTransaction,
      });
    }
    if (existingTransaction.status === "pending") {
      return res.status(200).json({
        success: true,
        message: "Transaction is pending",
        transaction: existingTransaction,
      });
    }
    if (existingTransaction.status === "failed") {
      return res.status(200).json({
        success: true,
        message: "Transaction already failed",
        transaction: existingTransaction,
      });
    }
    if (existingTransaction.status === "Reversed") {
      return res.status(500).json({
        success: true,
        message: "Transaction already Reversed",
        transaction: existingTransaction,
      });
    }
  }

  //   * Step 3: Check Account Status Of From Account and To Account
  if (
    fromuserAccount.status !== "active" ||
    touserAccount.status !== "active"
  ) {
    return res.status(400).json({
      success: false,
      message: "One or both accounts are not active",
    });
  }
  if (
    fromuserAccount.status === "frozen" ||
    touserAccount.status === "frozen"
  ) {
    return res.status(400).json({
      success: false,
      message: "One or both accounts are frozen",
    });
  }

//   * Step 4: Check if sender has sufficient balance
}
