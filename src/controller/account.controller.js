const Account = require("../models/account.model");

async function createAccount(req,res,next) {
    const user = req.user;

    try {
        const account = new Account({
            user:user._id,
        });

        await account.save();

        return res.status(201).json({ message: "Account created successfully", account });
    }
    catch(error) {
        return res.status(500).json({ message: error.message });
    }
}

module.exports = {
    createAccount
}