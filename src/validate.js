const fs = require("fs");
const path = require("path");

/**
 * TODO (students):
 * - check required fields are present and non-empty strings
 * - check ids are unique
 * - check the referenced file exists inside the repo
 * - show clear error messages (which entry + which field)
 */

const REQUIRED_FIELDS = ["id","title","file","creator","sourceUrl","license","licenseUrl"];

function fail(msg) {
  console.error(`VALIDATION ERROR: ${msg}`);
  process.exit(1);
}

function loadAssetsJson() {
  const p = path.join(process.cwd(), "assets.json");
  if (!fs.existsSync(p)) fail("assets.json not found.");
  const raw = fs.readFileSync(p, "utf-8");
  let data;
  try { data = JSON.parse(raw); } catch { fail("assets.json is not valid JSON."); }
  if (!Array.isArray(data)) fail("assets.json must be an array.");
  return data;
}

function main() {
  const assets = loadAssetsJson();

  // TODO: implement validation rules
  if (assets.length === 0) fail("assets.json is empty.");

  console.log(`Starter validation OK (basic): ${assets.length} assets.`);
}

if (require.main === module) main();

module.exports = { REQUIRED_FIELDS };
