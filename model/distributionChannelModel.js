const mongoose = require("mongoose");

// SAP search-help list -> MongoDB collection "distribution_channels"
// Same fields as the Excel file. Data is loaded by scripts/seedReferenceData.js
const referenceSchema = new mongoose.Schema(
  {
    Distribution_Channel: { type: String, required: true, trim: true }, // SAP payload field: VTWEG
    Description: { type: String, default: "", trim: true },
  },
  { versionKey: false }
);

module.exports = mongoose.model("DistributionChannel", referenceSchema, "distribution_channels");
