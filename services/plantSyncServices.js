const axios = require("axios");
const Plant = require("../model/plantModel");
const logger = require("../config/logger");

const syncPlantsFromSAP = async () => {

  try {

    // Fetch data from SAP ABAP OData API
     const response = await axios.get(
   process.env.SAP_PLANT_API_URL,
      {
        headers: {
          Accept: "application/json"
        },
        timeout: 30000
      }
    );

    // Extract records
    const sapPlants =
      response.data?.d?.results ||
      response.data?.value ||
      [];

    // Map SAP fields to MongoDB fields
    const operations = sapPlants.map(item => {

      if (!item.Plant) {
        throw new Error("Plant code is missing in SAP response");
      }

 return {
  updateOne: {
    filter: {
      Plant: String(item.Plant).trim()
    },
    update: {
      $set: {
        Plant: String(item.Plant).trim(),
        Description: String(item.Description || "").trim()
      }
    },
    upsert: true
  }
};

    });

    // Insert new records or update existing records
    if (operations.length > 0) {
      await Plant.bulkWrite(operations);
    }

    logger.info({
      message: "Plant synchronization completed",
      count: operations.length
    });

    return {
      success: true,
      count: operations.length
    };

  } catch (error) {

    logger.error({
      message: "Plant synchronization failed",
      error: error.message
    });

    throw error;
  }
};

module.exports = { syncPlantsFromSAP };