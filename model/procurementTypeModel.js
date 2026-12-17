const mongoose = require("mongoose");

// SAP search-help list -> MongoDB collection "procurement_types"
// Same fields as the Excel file. Data is loaded by scripts/seedReferenceData.js
const referenceSchema = new mongoose.Schema(
  {
    Procurement_Type: { type: String, required: true, trim: true }, // SAP payload field: BESKZ
    Description: { type: String, default: "", trim: true },
  },
  { versionKey: false }
);

module.exports = mongoose.model("ProcurementType", referenceSchema, "procurement_types");
