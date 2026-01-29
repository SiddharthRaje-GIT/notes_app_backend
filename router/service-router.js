
// SINCE THE CODE SMALL, THERE IS NO CONTROLLER FILE --> ALL CODE IS WRITTEN HERE

const express = require ("express");
const Service = require ("../models/servicem")

const router = express.Router();

router.get('/service', async(req, res) => {
    try {
        const response = await Service.find();
        if(!response) {
            res.json({msg: "No Job Data available"});
            return;
        }
        res.json({msg: response})
    } catch (error) {
        console.log("service-router error" , error)
    }
})

module.exports = router;