test("starter sanity: basic files exist", () => {
  const fs = require("fs");
  expect(fs.existsSync("assets.json")).toBe(true);
  expect(fs.existsSync("templates/gallery.template.html")).toBe(true);
  expect(fs.existsSync("templates/licenses.template.html")).toBe(true);
});
