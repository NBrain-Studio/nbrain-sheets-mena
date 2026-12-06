const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");
const Utilities = {
  newBlob: (s) => ({ getBytes: () => Array.from(Buffer.from(String(s), "utf8")).map((b) => (b > 127 ? b - 256 : b)) }),
  base64Encode: (arr) => Buffer.from(arr.map((b) => (b < 0 ? b + 256 : b))).toString("base64"),
};
const ctx = { Utilities, console };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "Code.gs"), "utf8"), ctx);
const golden = JSON.parse(fs.readFileSync(path.join(__dirname, "golden_vectors.json"), "utf8"));
const cases = JSON.parse(fs.readFileSync(path.join(__dirname, "cases.json"), "utf8"));
let n = 0;
for (const g of golden) {
  assert.strictEqual(ctx.NBRAIN_TAFQEET(g.amount, g.code), g.ar, `AR ${g.amount} ${g.code}`);
  assert.strictEqual(ctx.NBRAIN_AMOUNT_WORDS_EN(g.amount, g.code), g.en, `EN ${g.amount} ${g.code}`);
  n += 2;
}
for (const c of cases.qr) { assert.strictEqual(ctx.NBRAIN_ZATCA_QR(...c.args), c.expected, "QR"); n++; }
for (const c of cases.vat) { assert.strictEqual(ctx.NBRAIN_VAT(...c.args), c.expected, `VAT ${c.args}`); n++; }
for (const i of cases.iban_valid) { assert.strictEqual(ctx.NBRAIN_IBAN_VALID(i), true, i); n++; }
for (const i of cases.iban_invalid) { assert.strictEqual(ctx.NBRAIN_IBAN_VALID(i), false, i); n++; }
assert.strictEqual(ctx.NBRAIN_ZATCA_QR("X", "300123456789003", new Date("2026-12-06T01:45:00.000Z"), 10, 1.5),
  ctx.NBRAIN_ZATCA_QR("X", "300123456789003", "2026-12-06T01:45:00Z", "10.00", "1.50"));
n++;
console.log(`APPS_SCRIPT_TESTS_OK ${n}`);
