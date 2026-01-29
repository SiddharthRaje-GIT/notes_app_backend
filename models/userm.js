const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const jwt = require("jsonwebtoken")

const userSchema = new Schema({
    username: {
        type: String, 
        require: true  
    },
    email: {
        type: String, 
        require: true  
    },
    phone: {
        type: String, 
        require: true  
    },  
    password: {
        type: String, 
        require: true  
    },
    isAdmin: {
        type: Boolean,
        default: false
    }
});

userSchema.methods.generateToken = async function(){
    try {
        return jwt.sign({
            userId: this._id.toString(),
            email: this.email,
            isAdmin: this.isAdmin,
        },
        ' JWT_SECRET_KEY ' // usually at .env file 
   )
    } catch (error) {
        console.error(error);
    }
};

const user = mongoose.model("user", userSchema);
module.exports = user;