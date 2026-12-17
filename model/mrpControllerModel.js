const mongoose = require("mongoose");

// SAP search-help list -> MongoDB collection "mrp_controllers"
// Same fields as the Excel file. Data is loaded by scripts/seedReferenceData.js
const referenceSchema = new mongoose.Schema(
  {
    MRP_Control: { type: String, required: true, trim: true }, // SAP payload field: DISPO
    Description: { type: String, default: "", trim: true },
  },
  { versionKey: false }
);

module.exports = mongoose.model("MrpController", referenceSchema, "mrp_controllers");
