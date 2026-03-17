const fs = require("fs");
const path = require("path");

/**
 * TODO (students):
 * - read assets.json
 * - build HTML cards and inject into template
 * - write dist/index.html
 */

function ensureDist() {
  const dist = path.join(process.cwd(), "dist");
  if (!fs.existsSync(dist)) fs.mkdirSync(dist);
  return dist;
}

function main() {
  const tpl = fs.readFileSync(path.join(process.cwd(), "templates", "gallery.template.html"), "utf-8");

  // TODO: replace with generated cards from assets.json
  const html = tpl.replace("{{CARDS}}", "<p>TODO: generate cards</p>");

  const dist = ensureDist();
  fs.writeFileSync(path.join(dist, "index.html"), html, "utf-8");
  console.log("Built dist/index.html (starter)");
}

if (require.main === module) main();
