
const express = require("express");
const router = express.Router();
const logger = require("../config/logger");
const asyncHandler = require("express-async-handler");
const MaterialType = require("../model/materialTypeModel");
//@route  GET /api/getMaterialTypes            -> all material types
const getMaterialTypes = asyncHandler(async (req, res) => {

    const materialTypes = await MaterialType.find(
        {},
        {
            Material_Type: 1,
            Description: 1,
            _id: 0
        }
    )
    .sort({ Material_Type: 1 })
    .lean();

    logger.info(
        { count: materialTypes.length },
        "Fetched material types list"
    );

    return res.status(200).json(materialTypes);
});

module.exports = { getMaterialTypes };
