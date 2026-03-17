const fs = require("fs");
const path = require("path");

/**
 * TODO (students):
 * - read assets.json
 * - generate a table rows list and inject into template
 * - write dist/licenses.html
 */

function ensureDist() {
  const dist = path.join(process.cwd(), "dist");
  if (!fs.existsSync(dist)) fs.mkdirSync(dist);
  return dist;
}

function main() {
  const tpl = fs.readFileSync(path.join(process.cwd(), "templates", "licenses.template.html"), "utf-8");

  // TODO: replace with generated rows from assets.json
  const html = tpl.replace("{{ROWS}}", "<tr><td colspan='3'>TODO: generate rows</td></tr>");

  const dist = ensureDist();
  fs.writeFileSync(path.join(dist, "licenses.html"), html, "utf-8");
  console.log("Built dist/licenses.html (starter)");
}

if (require.main === module) main();
