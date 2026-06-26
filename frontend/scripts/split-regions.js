const fs = require("fs");
const path = require("path");

const inputPath = path.join(__dirname, "../public/data/regions.geojson");
const outputDir = path.join(__dirname, "../public/data/regions");
const indexPath = path.join(__dirname, "../public/data/region-index.json");

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const geojson = JSON.parse(fs.readFileSync(inputPath, "utf8"));

const index = geojson.features.map((feature) => {
  const id = feature.properties.shapeID;
  const safeId = id.replace(/[^a-zA-Z0-9-_]/g, "_");

  const singleFeature = {
    type: "Feature",
    properties: feature.properties,
    geometry: feature.geometry,
  };

  fs.writeFileSync(
    path.join(outputDir, `${safeId}.geojson`),
    JSON.stringify(singleFeature),
  );

  return {
    id,
    name: feature.properties.shapeName,
    type: "Region",
    country: feature.properties.shapeGroup,
    shapeType: feature.properties.shapeType,
    file: `/data/regions/${safeId}.geojson`,
    aliases: [],
  };
});

fs.writeFileSync(indexPath, JSON.stringify(index));

console.log(`Created ${index.length} region files.`);
console.log("Created region-index.json");