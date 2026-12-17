const mongoose = require("mongoose");

// SAP search-help list -> MongoDB collection "valuation_classes"
// Same fields as the Excel file. Data is loaded by scripts/seedReferenceData.js
const referenceSchema = new mongoose.Schema(
  {
    Valuation_Class: { type: String, required: true, trim: true }, // SAP payload field: BKLAS
    Description: { type: String, default: "", trim: true },
    Material_Type: { type: String, trim: true }, // material type this valuation class applies to
  },
  { versionKey: false }
);

module.exports = mongoose.model("ValuationClass", referenceSchema, "valuation_classes");
