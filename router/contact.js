const express = require("express");
const router = express.Router();
const contactform = require("../controller/conctrl.js") ;


router.post("/contact", contactform);

module.exports = router;