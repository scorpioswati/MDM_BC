const mongoose = require("mongoose");

// SAP search-help list -> MongoDB collection "sales_orgs"
// Same fields as the Excel file. Data is loaded by scripts/seedReferenceData.js
const referenceSchema = new mongoose.Schema(
  {
    Sales_Organization: { type: String, required: true, trim: true }, // SAP payload field: VKORG
    Description: { type: String, default: "", trim: true },
    Plant: { type: String, trim: true }, // plant this value belongs to
    Distribution_Channel: { type: String, trim: true }, // distribution channel for this sales org
  },
  { versionKey: false }
);

module.exports = mongoose.model("SalesOrg", referenceSchema, "sales_orgs");
