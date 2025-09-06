const { request } = require('express');
const playerModel = require('../model/players');

exports.createPlayers = async (req, res) => {
  try {
    const { playerName, playerPosition, playerAge, playerCountry, playerNumber } = req.body;

    if (playerPosition === "Goal Keeper") {

      const existingGK = await playerModel.findOne({ playerPosition: "Goal Keeper" });

      if (existingGK) {
        return res.status(400).json({
          error: "A Goal keeper already exists"
        });
      }
    }


    if (playerPosition === "Right Back") {

      const existingGK = await playerModel.findOne({ playerPosition: "Right Back" });

      if (existingGK) {
        return res.status(400).json({
          error: "A Right Back already exists"
        });
      }
    }

    if (playerPosition === "Left Back") {

      const existingGK = await playerModel.findOne({ playerPosition: "Left Back" });

      if (existingGK) {
        return res.status(400).json({
          error: "A Left Back already exists"
        });
      }
    }

    if (playerPosition === "Defensive Midfielder") {

      const existingGK = await playerModel.findOne({ playerPosition: "Defensive Midfielder" });

      if (existingGK) {
        return res.status(400).json({
          error: "A Defensive Midfielder already exists"
        });
      }
    }

    if (playerPosition === "Right Winger") {

      const existingGK = await playerModel.findOne({ playerPosition: "Right Winger" });

      if (existingGK) {
        return res.status(400).json({
          error: "A Right Winger already exists"
        });
      }
    }


    if (playerPosition === "Left Winger") {

      const existingGK = await playerModel.findOne({ playerPosition: "Left Winger" });

      if (existingGK) {
        return res.status(400).json({
          error: "A Left Winger already exists"
        });
      }
    }


    if (playerPosition === "Striker") {

      const existingGK = await playerModel.findOne({ playerPosition: "Striker" });

      if (existingGK) {
        return res.status(400).json({
          error: "A Striker already exists"
        });
      }
    }


    if (playerPosition === "Center Back") {

      const existingCB = await playerModel.find({ playerPosition: "Center Back" });

      if (existingCB.length >= 2) {
        return res.status(400).json({
          error: "Center Back must not exceed 2"
        });
      }
    }


    if (playerPosition === "Central Midfielder") {

      const existingCB = await playerModel.find({ playerPosition: "Central Midfielder" });

      if (existingCB.length >= 2) {
        return res.status(400).json({
          error: "Central Midfielder must not exceed 2"
        });
      }
    }


    const player = new playerModel({
      playerName,
      playerPosition,
      playerNumber,
      playerCountry: playerCountry.toLowerCase(),
      playerAge
    });

    await player.save()
    res.status(201).json({
      message: `Player successfully created`,
      data: player
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    })
  }
};


exports.getAll = async (req, res) => {
  try {
    const allPlayers = await playerModel.find();

    if (allPlayers.length === 0) {
      return res.status(404).json(`This database is empty`)
    }

    res.status(200).json({
      message: `All players found in the database`,
      total: allPlayers.length,
      data: allPlayers
    })

  } catch (error) {
    res.status(500).json({
      error: error.message
    })
  }
};


exports.getPlayerByPosiion = async (req, res) => {
  try {
    const { playerPosition } = req.params;
    console.log(playerPosition)
    const findPlayer = await playerModel.findOne({ playerPosition: playerPosition.toLowerCase()});

    if (!findPlayer) {
      return res.status(404).json(`No player with the position: ${playerPosition} in this database`)
    }

    res.status(200).json({
      message: `Player with the position: ${playerPosition} found`,
      total: findPlayer.length,
      data: findPlayer
    })
  } catch (error) {
    res.status(500).json({
      error: error.message
    })
  }
};



exports.getPlayerByNum = async (req, res) => {
  try {
    const { playerNumber } = req.params;
    const findPlayer = await playerModel.findOne({ playerNumber: playerNumber });

    if (!findPlayer) {
      return res.status(404).json(`No player with the number ${playerNumber} in this database`)
    }

    res.status(200).json({
      message: `Below is the player with the number ${playerNumber}`,
      data: findPlayer
    })
  } catch (error) {
    res.status(500).json({
      error: error.message
    })
  }
};



exports.getPlayerById = async (req, res) => {
  try {
    const { id } = req.params;
    const findPlayer = await playerModel.findById(id);

    if (!findPlayer) {
      return res.status(404).json(`No player with the number ${id} in this database`)
    }

    res.status(200).json({
      message: `Below is the player with the ID: ${id}`,
      data: findPlayer
    })
  } catch (error) {
    res.status(500).json({
      error: error.message
    })
  }
};


exports.getPlayerByName = async (req, res) => {
  try {
    const { playerName } = req.params;

    const findPlayer = await playerModel.find({ playerName: playerName });

    if (!findPlayer) {
      return res.status(404).json(`No player with the name ${playerName} in the database`)
    }

    res.status(200).json({
      message: `Player with the name ${playerName} found`,
      total: findPlayer.length,
      data: findPlayer
    })
  } catch (error) {
    res.status(500).json({
      error: error.message
    })
  }
};


exports.deletePlayerByID = async (req, res) => {
  try {
    const { id } = req.params;

    const player = await playerModel.findOneAndDelete()

    if (!player) {
      return res.status(404).json(`Player with the ID: ${id} not found`)
    }

    res.status(200).json({
      message: `Player deleted successfully`,
      data: player
    })
  } catch (error) {
    res.status(500).json({
      error: error.message
    })
  }
};


exports.clearDb = async (req, res) => {
  try {
    const db = await playerModel.deleteMany({})
    if (db.deletedCount === 0) {
      return res.status(400).json(`This database is empty`)
    }

    res.status(200).json({
      message: `Database cleared`,
      data_deleted: db.deletedCount
    })
  } catch (error) {
    res.status(500).json({
      error: error.message
    })
  }
};