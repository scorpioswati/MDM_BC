const express = require("express");
const router = express.Router();
const { getMaterialTypes, syncMaterialType } = require("../controller/materialTypeController");


// Synchronize SAP data into MongoDB
router.post("/materialType/sync", syncMaterialType);
router.get("/getMaterialTypes", getMaterialTypes);

module.exports = router;