const mongoose = require("mongoose");

// SAP search-help list -> MongoDB collection "material_groups"
// Same fields as the Excel file. Data is loaded by scripts/seedReferenceData.js
const referenceSchema = new mongoose.Schema(
  {
    Material_Group: { type: String, required: true, trim: true }, // SAP payload field: MATKL
    Description: { type: String, default: "", trim: true },
  },
  { versionKey: false }
);

module.exports = mongoose.model("MaterialGroup", referenceSchema, "material_groups");
