const mongoose = require("mongoose");

// SAP search-help list -> MongoDB collection "production_supervisors"
// Same fields as the Excel file. Data is loaded by scripts/seedReferenceData.js
const referenceSchema = new mongoose.Schema(
  {
    Product_Supervisor: { type: String, required: true, trim: true }, // SAP payload field: FEVOR
    Description: { type: String, default: "", trim: true },
    Plant: { type: String, trim: true }, // plant this value belongs to
  },
  { versionKey: false }
);

module.exports = mongoose.model("ProductionSupervisor", referenceSchema, "production_supervisors");
