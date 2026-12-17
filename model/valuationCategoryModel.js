const mongoose = require("mongoose");

// SAP search-help list -> MongoDB collection "valuation_categories"
// Same fields as the Excel file. Data is loaded by scripts/seedReferenceData.js
const referenceSchema = new mongoose.Schema(
  {
    Valuation_Category: { type: String, required: true, trim: true },
    Description: { type: String, default: "", trim: true },
    Plant: { type: String, trim: true }, // plant this value belongs to
  },
  { versionKey: false }
);

module.exports = mongoose.model("ValuationCategory", referenceSchema, "valuation_categories");
