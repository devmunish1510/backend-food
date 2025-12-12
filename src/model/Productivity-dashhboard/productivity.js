const mongoose = require("mongoose");

const DestinationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  subtitle: { type: String, required: true },
  price: { type: String, required: true },
  image: { type: String, required: true }
});

module.exports = mongoose.model("Destination", DestinationSchema);
