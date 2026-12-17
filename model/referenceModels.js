// Lookup of every reference model by collection name, e.g. models["plants"]
const models = {
  plants: require("./plantModel"),
  material_types: require("./materialTypeModel"),
  material_groups: require("./materialGroupModel"),
  storage_locations: require("./storageLocationModel"),
  storage_conditions: require("./storageConditionModel"),
  sales_orgs: require("./salesOrgModel"),
  mrp_types: require("./mrpTypeModel"),
  mrp_controllers: require("./mrpControllerModel"),
  lot_sizes: require("./lotSizeModel"),
  procurement_types: require("./procurementTypeModel"),
  product_hierarchies: require("./productHierarchyModel"),
  production_supervisors: require("./productionSupervisorModel"),
  purchase_groups: require("./purchaseGroupModel"),
  valuation_categories: require("./valuationCategoryModel"),
  valuation_classes: require("./valuationClassModel"),
  base_uoms: require("./baseUomModel"),
  distribution_channels: require("./distributionChannelModel"),
  divisions: require("./divisionModel"),
  external_material_groups: require("./externalMaterialGroupModel"),
};

module.exports = models;
