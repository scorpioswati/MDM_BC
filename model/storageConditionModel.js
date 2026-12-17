const mongoose = require("mongoose");

// SAP search-help list -> MongoDB collection "storage_conditions"
// Same fields as the Excel file. Data is loaded by scripts/seedReferenceData.js
const referenceSchema = new mongoose.Schema(
  {
    Storage_Condition: { type: String, required: true, trim: true },
    Description: { type: String, default: "", trim: true },
  },
  { versionKey: false }
);

module.exports = mongoose.model("StorageCondition", referenceSchema, "storage_conditions");
