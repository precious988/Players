const { createPlayers, getAll, getPlayerById, getPlayerByNum, getPlayerByName, deletePlayerByID, clearDb, getPlayerByPosiion } = require('../controller/players')

const router = require('express').Router()

router.post('/player', createPlayers);

router.get('/all', getAll);

router.get('/posiion/:playerPosition', getPlayerByPosiion);

router.get('/player/:id', getPlayerById);

router.get('/player/:playerNumber', getPlayerByNum);

router.get('/getPlayer/:playerName', getPlayerByName);

router.delete('/deletePlayer/:id', deletePlayerByID);

router.delete('/clear', clearDb);


module.exports = router