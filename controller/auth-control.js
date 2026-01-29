const user = require("../models/userm")
const bcrypt = require('bcrypt');

//----------------------
// HOME ROUTE HANDLING
//----------------------
const home = async(req, res)=>  {
    try {
        res.send("Router folder working inside controller")
    } catch (error) {
        console.log(err);
        
    }
}


//-------------------------
// REGISTER ROUTE HANDLING
//-------------------------

const register = async(req, res)=>  {
    try {
        const {username, email, phone, password} = req.body;
        let userexist = await user.findOne({email: email})
        if (userexist){
            await res.json({"msg": "the email already exist"})
            return;
        }
        console.log(req.body)
        const usercreated = await user.create({username, email, phone, password})
        console.log(usercreated);
        res.json({message: req.body, token: await usercreated.generateToken(), userID: usercreated._id.toString()})
    } catch (error) {
        console.log(error);
        
    }
}


//----------------------
// LOGIN ROUTE HANDLING
//----------------------
const login = async (req, res) => {
  try {
    const {email, password} = req.body;

    const userExist = await user.findOne({email : email });
    if (!userExist) {
      console.log("email doesn't exist");
      return res.status(400).json({ message: "Email does not exist" });
      
    }

    const valpass = await bcrypt.compare(password, userExist.password);
    // if (!valpass) {
    //   console.log("incorrect pswd");
    //   return res.status(401).json({ message: "Invalid password" });
    // }
    // else{
    res.json({
      message: req.body,
      token: await userExist.generateToken(),
      userID: userExist._id.toString(),
    });
  // }

  } catch (error) {
    console.log("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }

};


//--------------------------
// USER-DATA ROUTE HANDLING - for auto fill data in contact form
//--------------------------

const User = async (req, res) => {
  try {
    const userData = req.User;
    console.log(userData);
   // res.json({ msg: "User data for contact form"})
    return  res.json({msg: data}); // to pass this data to frontend
    
  } catch (error) {
    console.log("error from authctrl User-Data",error);
  }

}

module.exports = {home, register, login, User}