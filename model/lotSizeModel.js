const mongoose = require("mongoose");

// SAP search-help list -> MongoDB collection "lot_sizes"
// Same fields as the Excel file. Data is loaded by scripts/seedReferenceData.js
const referenceSchema = new mongoose.Schema(
  {
    Lot_Size: { type: String, required: true, trim: true }, // SAP payload field: DISLS
    Description: { type: String, default: "", trim: true },
  },
  { versionKey: false }
);

module.exports = mongoose.model("LotSize", referenceSchema, "lot_sizes");
