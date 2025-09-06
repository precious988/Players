const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema({
  playerName: {
    type: String,
    require: [true, "PlayerName is required"],
    trim: true,
  },

  playerNumber: {
    type: Number,
    require: [true, "PlayerNumber is required"],
    unique: true
  },

  playerCountry: {
    type: String,
    require: [true, "PlayerCountry is required"],
    trim: true,
    lowercase: true
  },

  playerPosition: {
    type: String,
    lowercase: true,
    enum: {
      values: ["goal keeper", "center back", "right back", "left back", "defensive midfielder", "central midfielder", "right winger", "left winger", "striker"],
      message: "This value is not allowed. Only goal keeper, center back, right back, left back, defensive midfielder, central midfielder, right winger, left winger, striker are required."
    },
    require: [true, "PlayerPosition is required"],
  },

  playerAge: {
    type: Number,
    require: [true, "PlayerAge is required"],
  }
}, { timestamps: true });

const playerModel = mongoose.model("players", playerSchema);

module.exports = playerModel