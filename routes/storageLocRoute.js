const express = require("express");
const router = express.Router();
const { getStorageLocations, syncStorageLocations } = require("../controller/storageLocController");


// Synchronize SAP data into MongoDB
router.post("/storage-locations/sync", syncStorageLocations);
router.get("/storage-locations/:plant", getStorageLocations);

module.exports = router;