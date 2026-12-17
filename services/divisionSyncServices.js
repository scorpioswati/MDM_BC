const axios = require("axios");
const Division = require("../model/divisionModel"); // Adjust the model import as necessary
const logger = require("../config/logger");

const syncDivisionFromSAP = async () => {
  try {
    // Fetch data from SAP ABAP OData API
    const response = await axios.get(
      process.env.SAP_DIVISION_API_URL, // Update the environment variable as necessary
      {
        headers: {
          Accept: "application/json"
        },
        timeout: 30000
      }
    );

    // Extract records
    const sapDivision =
      response.data?.d?.results ||
      response.data?.value ||
      [];

    // Map SAP fields to MongoDB fields
    const operations = sapDivision.map(item => {
      if (!item.Division) {
        throw new Error("Division is missing in SAP response");
      }

      return {
        updateOne: {
          filter: {
            Division: String(item.Division).trim()
          },
          update: {
            $set: {
              Division: String(item.Division).trim(),
              Description: String(item.Description || "").trim()
            }
          },
          upsert: true
        }
      };
    });

    // Insert new records or update existing records
    if (operations.length > 0) {
      await Division.bulkWrite(operations);
    }

    logger.info({
      message: "Division synchronization completed",
      count: operations.length
    });

    return {
      success: true,
      count: operations.length
    };

  } catch (error) {
    logger.error({
      message: "DIVISION synchronization failed",
      error: error.message
    });

    throw error;
  }
};

module.exports = { syncDivisionFromSAP };