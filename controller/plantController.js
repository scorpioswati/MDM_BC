const asyncHandler = require("express-async-handler");
const Plant = require("../model/plantModel");
const logger = require("../config/logger");



//@desc   Get all plants (for the Plant dropdown)
//@route  GET /api/getPlants            -> all plants

const getPlants = asyncHandler(async (req, res) => {
  const plants = await Plant.find({}, { Plant: 1, Description: 1, _id: 0 })
    .sort({ Plant: 1 })
    .lean();

  logger.info({ count: plants.length }, "Fetched plants list");
  res.status(200).json(plants);
  
 
});



module.exports = { getPlants};