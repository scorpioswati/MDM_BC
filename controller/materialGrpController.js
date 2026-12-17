const asyncHandler = require("express-async-handler");
//const Plant = require("../model/plantModel");
const logger = require("../config/logger");
const MaterialGroup = require("../model/materialGroupModel")

const { syncMaterialGrpFromSAP } = require("../services/materialGrpSyncServices");

const syncMaterialGroup = asyncHandler(async (req, res) => {
  const result = await syncMaterialGrpFromSAP();

  res.status(200).json({
    success: true,
    message: "Material Group synchronized successfully",
    count: result.count
  });
});
//@desc   Get all plants (for the Plant dropdown)
//@route  GET /api/getPlants            -> all plants

const getMaterialGrp = asyncHandler(async (req, res) => {
  const materialGroup = await MaterialGroup.find({}, { Division: 1, Description: 1, _id: 0 })
    .sort({ Base_Unit: 1 })
    .lean();

  logger.info({ count: materialGroup.length }, "Fetched plants list");
  res.status(200).json(materialGroup);
  
 
});



module.exports = { getMaterialGrp, syncMaterialGroup};