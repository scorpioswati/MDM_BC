const mongoose = require("mongoose");

// SAP search-help list -> MongoDB collection "mrp_types"
// Same fields as the Excel file. Data is loaded by scripts/seedReferenceData.js
const referenceSchema = new mongoose.Schema(
  {
    MRP_Type: { type: String, required: true, trim: true }, // SAP payload field: DISMM
    Description: { type: String, default: "", trim: true },
  },
  { versionKey: false }
);

module.exports = mongoose.model("MrpType", referenceSchema, "mrp_types");
