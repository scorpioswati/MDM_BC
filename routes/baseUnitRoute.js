const express = require("express");
const router = express.Router();

const { getBaseUnits, syncBaseUnit } = require("../controller/baseUnitController");
//const validateToken = require("../middleware/validateTokenHandler");

// Endpoint name = function name.  Mounted in index.js as: app.use("/api", plantRoutes)
// The token check is added on each route (not router.use), so it never blocks other /api routes such as login.
router.post("/baseUnit/sync", syncBaseUnit);
router.get("/getBaseUnits",  getBaseUnits);


module.exports = router;