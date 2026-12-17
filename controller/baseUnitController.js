const asyncHandler = require("express-async-handler");
//const Plant = require("../model/plantModel");
const logger = require("../config/logger");
const BaseUom = require("../model/baseUomModel")
const { syncBaseUnitFromSAP } = require("../services/baseUnitSyncServices");
const syncBaseUnit = asyncHandler(async (req, res) => {
  const result = await syncBaseUnitFromSAP();

  res.status(200).json({
    success: true,
    message: "Base Unit synchronized successfully",
    count: result.count
  });
});

//@desc   Get all plants (for the Plant dropdown)
//@route  GET /api/getPlants            -> all plants

const getBaseUnits = asyncHandler(async (req, res) => {
  const baseUnits = await BaseUom.find({}, { Base_Unit: 1, Description: 1, _id: 0 })
    .sort({ Base_Unit: 1 })
    .lean();

  logger.info({ count: baseUnits.length }, "Fetched plants list");
  res.status(200).json(baseUnits);
  
 
});



module.exports = { getBaseUnits, syncBaseUnit};