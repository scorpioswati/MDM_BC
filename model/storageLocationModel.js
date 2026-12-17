const mongoose = require("mongoose");

// SAP search-help list -> MongoDB collection "storage_locations"
// Same fields as the Excel file. Data is loaded by scripts/seedReferenceData.js
const referenceSchema = new mongoose.Schema(
  {
    Storage_Location: { type: String, required: true, trim: true }, // SAP payload field: LGORT
    Description: { type: String, default: "", trim: true },
    Plant: { type: String, trim: true }, // plant this value belongs to
  },
  { versionKey: false }
);

module.exports = mongoose.model("StorageLocation", referenceSchema, "storage_locations");
