const express = require("express");
const router = express.Router();
const { getMaterialTypes } = require("../controller/materialTypeController");

router.get("/getMaterialTypes", getMaterialTypes);

module.exports = router;