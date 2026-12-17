
const axios = require("axios");
const StorageLocation = require("../model/storageLocationModel");
const logger = require("../config/logger");

const syncStorageLocationsFromSAP = async (plant) => {
  try {
    const response = await axios.get(
      process.env.SAP_STORAGE_LOCATION_API_URL,
      {
        params: {
          // Use this only if your ABAP API supports this parameter.
          Plant: plant
        },
        headers: {
          Accept: "application/json"
        },
        timeout: 30000
      }
    );

    const sapStorageLocations =
      response.data?.d?.results ||
      response.data?.value;

    if (!Array.isArray(sapStorageLocations)) {
      throw new Error("Invalid SAP Storage Location response");
    }

    const operations = sapStorageLocations.map(item => {
      const plantCode = String(item.Plant || plant || "").trim();
      const storageCode = String(item.Storage_Location || "").trim();

      if (!plantCode || !storageCode) {
        throw new Error("Plant or Storage Location is missing in SAP response");
      }

      return {
        updateOne: {
          filter: {
            Plant: plantCode,
            Storage_Location: storageCode
          },
          update: {
            $set: {
              Plant: plantCode,
              Storage_Location: storageCode,
              Description: String(item.Description || "").trim()
            }
          },
          upsert: true
        }
      };
    });

    if (operations.length > 0) {
      await StorageLocation.bulkWrite(operations);
    }

    logger.info({
      message: "Storage Location synchronization completed",
      plant,
      count: operations.length
    });

    return {
      success: true,
      count: operations.length
    };

  } catch (error) {
    logger.error({
      message: "Storage Location synchronization failed",
      plant,
      error: error.message
    });

    throw error;
  }
};

module.exports = { syncStorageLocationsFromSAP };
