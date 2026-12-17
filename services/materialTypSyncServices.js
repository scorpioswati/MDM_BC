const axios = require("axios");
const MaterialType = require("../model/materialTypeModel");
const logger = require("../config/logger");

const syncMaterialTypFromSAP = async () => {

  try {

    // Fetch data from SAP ABAP OData API
     const response = await axios.get(
   process.env.SAP_MATERIAL_TYPE__API_URL,
      {
        headers: {
          Accept: "application/json"
        },
        timeout: 30000
      }
    );

    // Extract records
    const sapMatType =
      response.data?.d?.results ||
      response.data?.value ||
      [];

    // Map SAP fields to MongoDB fields
    const operations = sapMatType.map(item => {

      if (!item.Material_Type) {
        throw new Error("Material code is missing in SAP response");
      }

 return {
  updateOne: {
    filter: {
      Material_Type: String(item.Material_Type).trim()
    },
    update: {
      $set: {
        Material_Type: String(item.Material_Type).trim(),
        Description: String(item.Description || "").trim()
      }
    },
    upsert: true
  }
};

    });

    // Insert new records or update existing records
    if (operations.length > 0) {
      await MaterialType.bulkWrite(operations);
    }

    logger.info({
      message: "Material Type synchronization completed",
      count: operations.length
    });

    return {
      success: true,
      count: operations.length
    };

  } catch (error) {

    logger.error({
      message: "Material Type synchronization failed",
      error: error.message
    });

    throw error;
  }
};

module.exports = { syncMaterialTypFromSAP };