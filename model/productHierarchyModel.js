const mongoose = require("mongoose");

// SAP search-help list -> MongoDB collection "product_hierarchies"
// Same fields as the Excel file. Data is loaded by scripts/seedReferenceData.js
const referenceSchema = new mongoose.Schema(
  {
    Product_Hierarchy: { type: String, required: true, trim: true }, // SAP payload field: PRODH
    Description: { type: String, default: "", trim: true },
  },
  { versionKey: false }
);

module.exports = mongoose.model("ProductHierarchy", referenceSchema, "product_hierarchies");
