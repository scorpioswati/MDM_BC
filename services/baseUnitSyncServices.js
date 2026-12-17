const axios = require("axios");
const BaseUom = require("../model/baseUomModel");
const logger = require("../config/logger");

const syncBaseUnitFromSAP = async () => {

  try {

    // Fetch data from SAP ABAP OData API
     const response = await axios.get(
   process.env.SAP_BASE_UNIT_API_URL,
      {
        headers: {
          Accept: "application/json"
        },
        timeout: 30000
      }
    );

    // Extract records
    const sapBaseUnit =
      response.data?.d?.results ||
      response.data?.value ||
      [];

    // Map SAP fields to MongoDB fields
    const operations = sapBaseUnit.map(item => {

      if (!item.BASE_UNIT) {
        throw new Error("BASE_UNIT code is missing in SAP response");
      }

 return {
  updateOne: {
    filter: {
      BASE_UNIT: String(item.BASE_UNIT).trim()
    },
    update: {
      $set: {
        BASE_UNIT: String(item.BASE_UNIT).trim(),
        Description: String(item.Description || "").trim()
      }
    },
    upsert: true
  }
};

    });

    // Insert new records or update existing records
    if (operations.length > 0) {
      await BaseUom.bulkWrite(operations);
    }

    logger.info({
      message: "BaseUom synchronization completed",
      count: operations.length
    });

    return {
      success: true,
      count: operations.length
    };

  } catch (error) {

    logger.error({
      message: "BASE_UNIT synchronization failed",
      error: error.message
    });

    throw error;
  }
};

module.exports = { syncBaseUnitFromSAP };