const contact = require("../models/contactm");


const contactform = async(req, res) =>{
    try {
        await contact.create(req.body);
        return res.json({ message: "message sent successfully" });
    } catch (error) {
        return res.json({message: "message not delivered"})
    }
};

module.exports = contactform;