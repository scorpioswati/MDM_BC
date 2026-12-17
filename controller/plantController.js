
const asyncHandler = require("express-async-handler");
const Plant = require("../model/plantModel");
const logger = require("../config/logger");
const { syncPlantsFromSAP } = require("../services/plantSyncServices");

// POST /api/plants/sync
const syncPlants = asyncHandler(async (req, res) => {
  const result = await syncPlantsFromSAP();

  res.status(200).json({
    success: true,
    message: "Plants synchronized successfully",
    count: result.count
  });
});

// GET /api/getPlants
const getPlants = asyncHandler(async (req, res) => {
  const plants = await Plant.find(
    {},
    { Plant: 1, Description: 1, _id: 0 }
  )
    .sort({ Plant: 1 })
    .lean();

  logger.info({ count: plants.length }, "Fetched plants list");

  res.status(200).json(plants);
});

module.exports = { getPlants, syncPlants };
