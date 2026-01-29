const {zod, default: z} = require("zod");

const signupzod = z.object({
    username: z

    .string({ required_error: "Name is required"})
    .trim()
    .min(3, {message: "atleast 3 characters"}),

    email: z

    .string({ required_error: "email is required"})
    .trim()
    .min(3, {message: "atleast 3 characters"}),
    


    phone: z

    .string({ required_error: "phone no. is required"})
    .trim()
    .max(30, {message: "max 30 character"})
    .min(4, {message: "atleast 4 characters"}),

    password: z

    .string({ required_error: "password is required"})
    .trim()
});

module.exports = signupzod;