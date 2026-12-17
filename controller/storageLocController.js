
const asyncHandler = require("express-async-handler");
const StorageLocation = require("../model/storageLocationModel");
const logger = require("../config/logger");
const { syncStorageLocationsFromSAP } = require("../services/storageLocSyncServices");

// POST /api/storage-locations/sync
const syncStorageLocations = asyncHandler(async (req, res) => {
  const { plant } = req.params;

  const result = await syncStorageLocationsFromSAP(plant);

  res.status(200).json({
    success: true,
    message: "Storage Locations synchronized successfully",
    count: result.count
  });
});

// GET: Fetch Storage Locations by Plant from MongoDB
const getStorageLocations = asyncHandler(async (req, res) => {
  const { plant } = req.params;

  const storageLocations = await StorageLocation.find(
    { Plant: plant },
    {
      Plant: 1,
      Storage_Location: 1,
      Description: 1,
      _id: 0
    }
  )
    .sort({ Storage_Location: 1 })
    .lean();

  logger.info({
    message: "Storage Locations fetched successfully",
    plant,
    count: storageLocations.length
  });

  res.status(200).json({
    success: true,
    count: storageLocations.length,
    data: storageLocations
  });
});

module.exports = {
  syncStorageLocations,
  getStorageLocations
};