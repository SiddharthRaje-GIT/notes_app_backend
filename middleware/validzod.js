const signupzod = require("../Validators/authvalid");
const {zod, default: z} = require("zod");


const validate = (signupzod) => async(req, res, next) => {
    try {
        const parseBody = await signupzod.parseAsync(req.body);
        req.body = parseBody;
        next();
    } catch (error) {
        console.log(error);
        res.json({ msg: "validation failed!!!!!!"})
    }
};

module.exports = validate;