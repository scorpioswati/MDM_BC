const mongoose = require("mongoose");

// SAP search-help list -> MongoDB collection "purchase_groups"
// Same fields as the Excel file. Data is loaded by scripts/seedReferenceData.js
const referenceSchema = new mongoose.Schema(
  {
    Purchase_Group: { type: String, required: true, trim: true }, // SAP payload field: EKGRP
    Description: { type: String, default: "", trim: true },
  },
  { versionKey: false }
);

module.exports = mongoose.model("PurchaseGroup", referenceSchema, "purchase_groups");
