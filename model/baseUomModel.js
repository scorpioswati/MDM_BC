const mongoose = require("mongoose");

// SAP search-help list -> MongoDB collection "base_uoms"
// Same fields as the Excel file. Data is loaded by scripts/seedReferenceData.js
const referenceSchema = new mongoose.Schema(
  {
    Base_Unit: { type: String, required: true, trim: true }, // SAP payload field: MEINS
    Description: { type: String, default: "", trim: true },
  },
  { versionKey: false }
);

module.exports = mongoose.model("BaseUom", referenceSchema, "base_uoms");
