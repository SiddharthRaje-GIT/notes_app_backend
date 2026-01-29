const { Schema, model, Mongoose} = require("mongoose");

const serviveSchema = new Schema({
    service: { type: String},
    description: { type: String},
    price : { type: String},
    provider: { type: String}
})

const Service = new model("Service", serviveSchema);

 module.exports = Service;