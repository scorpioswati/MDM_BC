const mongoose = require("mongoose");

// SAP search-help list -> MongoDB collection "plants"
// Same fields as the Excel file. Data is loaded by scripts/seedReferenceData.js
const referenceSchema = new mongoose.Schema(
  {
    Plant: { type: String, required: true, trim: true }, // SAP payload field: WERKS
    Description: { type: String, default: "", trim: true },
  },
  { versionKey: false }
);

module.exports = mongoose.model("Plant", referenceSchema, "plants");
