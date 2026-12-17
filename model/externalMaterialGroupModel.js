const mongoose = require("mongoose");

// SAP search-help list -> MongoDB collection "external_material_groups"
// Same fields as the Excel file. Data is loaded by scripts/seedReferenceData.js
const referenceSchema = new mongoose.Schema(
  {
    External_Material_Group: { type: String, required: true, trim: true },
    Description: { type: String, default: "", trim: true },
  },
  { versionKey: false }
);

module.exports = mongoose.model("ExternalMaterialGroup", referenceSchema, "external_material_groups");
