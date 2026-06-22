const mongoose = require("mongoose");

const AthleteSchema = new mongoose.Schema({
  name: String,
  sport: String,
  age: Number,
  achievements: String,
  image: String,
});

module.exports = mongoose.model("Athlete", AthleteSchema);