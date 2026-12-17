const mongoose = require("mongoose");

// SAP search-help list -> MongoDB collection "material_types"
// Same fields as the Excel file. Data is loaded by scripts/seedReferenceData.js
const referenceSchema = new mongoose.Schema(
  {
    Material_Type: { type: String, required: true, trim: true }, // SAP payload field: MTART
    Description: { type: String, default: "", trim: true },
  },
  { versionKey: false }
);

module.exports = mongoose.model("MaterialType", referenceSchema, "material_types");
