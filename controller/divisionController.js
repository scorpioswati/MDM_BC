const asyncHandler = require("express-async-handler");
//const Plant = require("../model/plantModel");
const logger = require("../config/logger");
const Division = require("../model/divisionModel")
const { syncDivisionFromSAP } = require("../services/divisionSyncServices");

const syncDivision = asyncHandler(async (req, res) => {
  const result = await syncDivisionFromSAP();

  res.status(200).json({
    success: true,
    message: "Division synchronized successfully",
    count: result.count
  });
});
//@desc   Get all plants (for the Plant dropdown)
//@route  GET /api/getPlants            -> all plants

const getDivision = asyncHandler(async (req, res) => {
  const division = await Division.find({}, { Division: 1, Description: 1, _id: 0 })
    .sort({ Base_Unit: 1 })
    .lean();

  logger.info({ count: division.length }, "Fetched plants list");
  res.status(200).json(division);
  
 
});



module.exports = { getDivision, syncDivision};