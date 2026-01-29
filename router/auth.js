const express = require("express");
const router = express.Router();
const authctrl = require("../controller/auth-control.js"); 
const validate = require("../middleware/validzod.js");
const signupzod = require("../Validators/authvalid.js");
//const  {home, register} = require("../controller/auth-control.js")  Aise direct bhi kr sakte hai bs curly bracket use krna 
const authmdlwr = require("../middleware/auth-midlwr.js")
router.get("/", authctrl.home);
router.post("/register",validate(signupzod), authctrl.register);
router.post("/login", authctrl.login);
router.get("/user", authmdlwr, authctrl.User);

module.exports = router;