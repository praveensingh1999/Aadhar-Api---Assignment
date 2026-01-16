const express = require("express");
const router = express.Router();
const { getAadharUser } = require("../controller/user");

// get user details api
router.post("/getaadharuser", getAadharUser);



module.exports = router;
