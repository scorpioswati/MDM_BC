
const express = require("express");
const router = express.Router();

const {
  getPlants,
  syncPlants
} = require("../controller/plantController");

// Synchronize SAP data into MongoDB
router.post("/plants/sync", syncPlants);

// Get plants from MongoDB
router.get("/getPlants", getPlants);

module.exports = router;
