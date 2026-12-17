/**
 * Loads the SAP search-help Excel files into MongoDB (one collection per list).
 * Only the fields that are in the Excel file are saved, with the Excel names written Like_This
 * (Plant, Description, Material_Type ...). The Excel "INDEX" column is only a row number and is not saved.
 *
 *   node scripts/seedReferenceData.js --dry   -> only reads the Excel files and prints a report
 *   node scripts/seedReferenceData.js         -> reads the Excel files and reloads every collection
 *
 * Each run replaces the content of the 19 collections with what is in the Excel files.
 * Put the .xlsx files in ./data/reference  (run from the project root).
 */
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const ExcelJS = require("exceljs");

const DATA_DIR = path.join(process.cwd(), "data", "reference");
const DRY = process.argv.includes("--dry");

// filePrefix  = start of the Excel file name
// collection  = MongoDB collection to create
// field       = name of the code field in MongoDB (Like_This)
// code/description/plant/distributionChannel/materialType = exact column headers in the Excel file
// Dependent fields are always saved as: Plant, Distribution_Channel, Material_Type
const SOURCES = [
  { filePrefix: "Material_Type_Search_Help", collection: "material_types", field: "Material_Type", code: "Material Type", description: "Description" },
  { filePrefix: "Material_Group_Search_Help", collection: "material_groups", field: "Material_Group", code: "Material Group", description: "Material Group Description" },
  { filePrefix: "Plant_Search_Help", collection: "plants", field: "Plant", code: "PLANT", description: "DESCRIPTION" },
  { filePrefix: "Storage_Location_Search_Help", collection: "storage_locations", field: "Storage_Location", code: "STORAGE_LOCATION", description: "DESCRIPTION", plant: "PLANT" },
  { filePrefix: "Storage_Condition_Search", collection: "storage_conditions", field: "Storage_Condition", code: "Storage Condition", description: "Description" },
  { filePrefix: "Sales_Organization_Search_Help", collection: "sales_orgs", field: "Sales_Organization", code: "Sales Organization", description: "Sales Org. Description", plant: "Plant", distributionChannel: "Distribution Channel" },
  { filePrefix: "MRP_TYPE_Search_Help", collection: "mrp_types", field: "MRP_Type", code: "MRP_TYPE", description: "DESCRIPTION" },
  { filePrefix: "MRP_control_Search_Help", collection: "mrp_controllers", field: "MRP_Control", code: "MRP Control", description: "DESRCIPTION" },
  { filePrefix: "Lot_Size_Search_Help", collection: "lot_sizes", field: "Lot_Size", code: "Lot Size", description: "Description" },
  { filePrefix: "Procurement_Type_Search_Help", collection: "procurement_types", field: "Procurement_Type", code: "PROCUREMENT_TYPE", description: "DESCRIPTION" },
  { filePrefix: "Product_Heirarchy_Search_Help", collection: "product_hierarchies", field: "Product_Hierarchy", code: "Product Heierarchy", description: "Description" },
  { filePrefix: "Product_Supervisior_Search_Help", collection: "production_supervisors", field: "Product_Supervisor", code: "Product Supervisior", description: "Description", plant: "Plant" },
  { filePrefix: "Purchase_Group_Search_Help", collection: "purchase_groups", field: "Purchase_Group", code: "PURCHASE_GROUP", description: "DESCRIPTION" },
  { filePrefix: "Valuation_Catergory_Search_Help", collection: "valuation_categories", field: "Valuation_Category", code: "VALUATION_CATEGORY", description: "DESCRIPTION", plant: "PLANT" },
  { filePrefix: "BASE_UOM_search_Help", collection: "base_uoms", field: "Base_Unit", code: "Base Unit", description: "Description" },
  { filePrefix: "Distribution_Channel", collection: "distribution_channels", field: "Distribution_Channel", code: "Distribution Channel", description: "Description" },
  { filePrefix: "DIVISION_SEARCH_HELP", collection: "divisions", field: "Division", code: "Division", description: "Division Description" },
  { filePrefix: "External_Material_Group_Search_Help", collection: "external_material_groups", field: "External_Material_Group", code: "External Material Group", description: "Description" },
  { filePrefix: "Valuation_Class_Search_Help", collection: "valuation_classes", field: "Valuation_Class", code: "VALUATION_CLASS", description: "DESCRIPTION", materialType: "P_MTYPE" },
];

// Cell -> trimmed string. Everything stays text so codes like "0001" keep their zeros.
function cellText(cell) {
  let v = cell.value;
  if (v === null || v === undefined) return "";
  if (typeof v === "object") {
    if (v.richText) v = v.richText.map((r) => r.text).join("");
    else if (v.result !== undefined) v = v.result;
    else if (v.text !== undefined) v = v.text;
  }
  return String(v ?? "").trim();
}

async function readSource(src, files) {
  // match ignoring case, spaces, underscores and dashes (so "Plant Search Help API.xlsx" also works)
  const norm = (t) => t.toLowerCase().replace(/[^a-z0-9]/g, "");
  const file = files.find((f) => /\.xlsx$/i.test(f) && norm(f).startsWith(norm(src.filePrefix)));
  if (!file) return { src, missing: true, docs: [], stats: {} };

  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(path.join(DATA_DIR, file));
  const ws = wb.getWorksheet("Data") || wb.worksheets[0];

  const headers = {};
  ws.getRow(1).eachCell((cell, col) => (headers[cellText(cell)] = col));

  const need = [src.code, src.description, src.plant, src.distributionChannel, src.materialType].filter(Boolean);
  const absent = need.filter((h) => !headers[h]);
  if (absent.length) throw new Error(`${file}: column(s) not found: ${absent.join(", ")}`);

  const get = (row, header) => (header ? cellText(row.getCell(headers[header])) : "");
  const map = new Map();
  const stats = { rowsRead: 0, skippedBlank: 0, duplicates: 0 };

  ws.eachRow((row, n) => {
    if (n === 1) return;
    stats.rowsRead++;
    const code = get(row, src.code);
    const plant = get(row, src.plant);
    // skip empty rows, notes such as "URL For API", and rows missing their plant
    if (!code || (src.plant && !plant)) return stats.skippedBlank++;

    // only add optional fields that really exist, otherwise MongoDB stores them as null
    const doc = { [src.field]: code, Description: get(row, src.description) };
    if (plant) doc.Plant = plant;
    const dc = get(row, src.distributionChannel);
    if (dc) doc.Distribution_Channel = dc;
    const mt = get(row, src.materialType);
    if (mt) doc.Material_Type = mt;
    const mapKey = [plant, code, dc, mt].join("|"); // only used here to merge duplicate rows, not saved

    const existing = map.get(mapKey);
    if (existing) {
      stats.duplicates++;
      if (!existing.Description && doc.Description) existing.Description = doc.Description;
    } else map.set(mapKey, doc);
  });

  return { src, file, docs: [...map.values()], stats };
}

(async () => {
  const files = fs.readdirSync(DATA_DIR).filter((f) => !f.startsWith("~$")); // ignore Excel temp files
  console.log(`\nFound ${files.length} file(s) in ${DATA_DIR}`);
  files.forEach((f) => console.log("   -", f));

  const results = [];
  for (const src of SOURCES) results.push(await readSource(src, files));

  console.log(`\n${DRY ? "DRY RUN (nothing written)" : "LOADING"} - folder: ${DATA_DIR}\n`);
  let total = 0;
  for (const r of results) {
    if (r.missing) {
      console.log(`  ! ${r.src.collection.padEnd(28)} file starting with "${r.src.filePrefix}" NOT FOUND`);
      continue;
    }
    total += r.docs.length;
    console.log(
      `  ${r.src.collection.padEnd(28)} ${String(r.docs.length).padStart(4)} records` +
        `   (rows read ${r.stats.rowsRead}, skipped ${r.stats.skippedBlank}, duplicates merged ${r.stats.duplicates})`
    );
  }
  console.log(`\n  Total: ${total} records\n`);
  if (DRY) return;

  const mongoose = require("mongoose");
  await mongoose.connect(process.env.MONGO_URI);

  const failed = [];
  for (const r of results.filter((x) => !x.missing && x.docs.length)) {
    try {
      const col = mongoose.connection.collection(r.src.collection);

      // start clean: remove the old collection (and its old indexes), then insert the Excel data
      try {
        await col.drop();
      } catch (e) {
        if (e.codeName !== "NamespaceNotFound") throw e; // did not exist yet: fine
      }
      await col.insertMany(r.docs);

      // unique index on the natural key (blocks duplicates; also makes lookups fast)
      const keyFields = {};
      if (r.src.plant) keyFields.Plant = 1;
      keyFields[r.src.field] = 1;
      if (r.src.distributionChannel) keyFields.Distribution_Channel = 1;
      if (r.src.materialType) keyFields.Material_Type = 1;
      await col.createIndex(keyFields, { unique: true });

      console.log(`  saved ${r.src.collection}: ${r.docs.length} records`);
    } catch (e) {
      // one failing collection must not stop the others
      console.log(`  FAILED ${r.src.collection}: ${e.message}`);
      failed.push(r.src.collection);
    }
  }

  // final check: record counts must match the Excel files
  console.log("\nCheck:");
  for (const r of results.filter((x) => !x.missing && x.docs.length)) {
    const total = await mongoose.connection.collection(r.src.collection).countDocuments({});
    const ok = total === r.docs.length;
    console.log(`  ${ok ? "OK     " : "PROBLEM"} ${r.src.collection.padEnd(28)} ${total} records`);
    if (!ok && !failed.includes(r.src.collection)) failed.push(r.src.collection);
  }
  await mongoose.disconnect();
  console.log(failed.length ? `\nFinished with problems in: ${failed.join(", ")}` : "\nDone - all collections OK.");
})().catch((e) => {
  console.error("Seed failed:", e.message);
  process.exit(1);
});