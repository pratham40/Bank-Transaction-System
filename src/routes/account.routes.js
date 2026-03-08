const express = require("express");
const { verifyUser } = require("../middleware/auth.middleware");
const { createAccount } = require("../controller/account.controller");

const router = express.Router();


router.post("/",verifyUser,createAccount);


module.exports = router;