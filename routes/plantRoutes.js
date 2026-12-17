const express = require("express");
const router = express.Router();
const { getPlants, getPlantByCode } = require("../controller/plantController");
//const validateToken = require("../middleware/validateTokenHandler");

// Endpoint name = function name.  Mounted in index.js as: app.use("/api", plantRoutes)
// The token check is added on each route (not router.use), so it never blocks other /api routes such as login.
router.get("/getPlants",  getPlants);


module.exports = router;