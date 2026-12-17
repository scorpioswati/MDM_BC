const axios = require("axios");
const MaterialGroup = require("../model/materialGroupModel");
const logger = require("../config/logger");

const syncMaterialGrpFromSAP = async () => {
  try {
    const response = await axios.get(
      process.env.SAP_Material_Group_API_URL,
      {
        headers: {
          Accept: "application/json"
        },
        timeout: 30000
      }
    );

    const sapMatGrp =
      response.data?.d?.results ||
      response.data?.value ||
      [];

    const operations = sapMatGrp.map(item => {
      if (!item.Material_Group) {
        throw new Error("Material group is missing in SAP response");
      }

      return {
        updateOne: {
          filter: {
            Material_Group: String(item.Material_Group).trim()
          },
          update: {
            $set: {
              Material_Group: String(item.Material_Group).trim(),
              Description: String(item.Description || "").trim()
            }
          },
          upsert: true
        }
      };
    });

    if (operations.length > 0) {
      await MaterialGroup.bulkWrite(operations);
    }

    logger.info({
      message: "Material group synchronization completed",
      count: operations.length
    });

    return {
      success: true,
      count: operations.length
    };
  } catch (error) {
    logger.error({
      message: "Material group synchronization failed",
      error: error.message
    });

    throw error;
  }
};

module.exports = { syncMaterialGrpFromSAP };