const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({

    itemName: String,

    description: String,

    category: String,

    location: String,

    status: String,

    image: String,

    claimed: {
        type: Boolean,
        default: false
    }

});

module.exports = mongoose.model("Item", itemSchema);