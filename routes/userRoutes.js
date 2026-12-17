const express = require("express");
const { registUser, loginUser, getCurrentUser} = require("../controller/userController");
const  validateToken  = require("../middleware/validateTokenHandler");
const router = express.Router();
// router.post('/register', registUser);

// router.post("/login",loginUser);

// router.get("/current", validateToken,getCurrentUser);
module.exports = router;    