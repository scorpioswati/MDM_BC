const express = require("express");
const router = express.Router();
const { getMaterialGrp } = require("../controller/materialGrpController");

router.get("/getMaterialGrp", getMaterialGrp);

module.exports = router;