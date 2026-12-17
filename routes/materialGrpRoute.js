const express = require("express");
const router = express.Router();
const { getMaterialGrp, syncMaterialGroup } = require("../controller/materialGrpController");
router.post("/syncMaterialGroup", syncMaterialGroup);
router.get("/getMaterialGrp", getMaterialGrp);


module.exports = router;