/* NBrain MENA Sheets Library v1.0.0 | MIT | https://nbra.in | Eng. Nadeem Mohamed Badr El-Din */

var NB_CURRENCIES = {"SAR": {"d": 2, "main": ["ريال", "سعودي", "ريالات", false], "sub": ["هللة", "", "هللات", true], "en": ["Saudi Riyal", "Saudi Riyals", "Halala", "Halalas"]}, "EGP": {"d": 2, "main": ["جنيه", "مصري", "جنيهات", false], "sub": ["قرش", "", "قروش", false], "en": ["Egyptian Pound", "Egyptian Pounds", "Piastre", "Piastres"]}, "AED": {"d": 2, "main": ["درهم", "إماراتي", "دراهم", false], "sub": ["فلس", "", "فلوس", false], "en": ["UAE Dirham", "UAE Dirhams", "Fils", "Fils"]}, "QAR": {"d": 2, "main": ["ريال", "قطري", "ريالات", false], "sub": ["درهم", "", "دراهم", false], "en": ["Qatari Riyal", "Qatari Riyals", "Dirham", "Dirhams"]}, "KWD": {"d": 3, "main": ["دينار", "كويتي", "دنانير", false], "sub": ["فلس", "", "فلوس", false], "en": ["Kuwaiti Dinar", "Kuwaiti Dinars", "Fils", "Fils"]}, "BHD": {"d": 3, "main": ["دينار", "بحريني", "دنانير", false], "sub": ["فلس", "", "فلوس", false], "en": ["Bahraini Dinar", "Bahraini Dinars", "Fils", "Fils"]}, "OMR": {"d": 3, "main": ["ريال", "عماني", "ريالات", false], "sub": ["بيسة", "", "بيسات", true], "en": ["Omani Rial", "Omani Rials", "Baisa", "Baisas"]}, "JOD": {"d": 3, "main": ["دينار", "أردني", "دنانير", false], "sub": ["فلس", "", "فلوس", false], "en": ["Jordanian Dinar", "Jordanian Dinars", "Fils", "Fils"]}, "MAD": {"d": 2, "main": ["درهم", "مغربي", "دراهم", false], "sub": ["سنتيم", "", "سنتيمات", false], "en": ["Moroccan Dirham", "Moroccan Dirhams", "Centime", "Centimes"]}, "TND": {"d": 3, "main": ["دينار", "تونسي", "دنانير", false], "sub": ["مليم", "", "مليمات", false], "en": ["Tunisian Dinar", "Tunisian Dinars", "Millime", "Millimes"]}};
var NB_TANWEEN = "\u064B";
var NB_ONES_M = ["", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة"];
var NB_ONES_F = ["", "واحدة", "اثنتان", "ثلاث", "أربع", "خمس", "ست", "سبع", "ثماني", "تسع"];
var NB_TENS = ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];
var NB_HUNDREDS = ["", "مائة", "مائتان", "ثلاثمائة", "أربعمائة", "خمسمائة", "ستمائة", "سبعمائة", "ثمانمائة", "تسعمائة"];
var NB_MAX = 1000000000000;

function nbAcc(w) { return w.endsWith("ة") ? w + NB_TANWEEN : w + NB_TANWEEN + "ا"; }
function nbDual(w) { return w.endsWith("ة") ? w.slice(0, -1) + "تان" : w + "ان"; }
function nbForms(noun, adj, plural) {
  if (adj) return [noun + " " + adj, nbDual(noun) + " " + adj + "ان", plural + " " + adj + "ة", nbAcc(noun) + " " + nbAcc(adj)];
  return [noun, nbDual(noun), plural, nbAcc(noun)];
}
var NB_SCALES = [
  [1000000000, ["مليار", "ملياران", "مليارات", nbAcc("مليار")]],
  [1000000, ["مليون", "مليونان", "ملايين", nbAcc("مليون")]],
  [1000, ["ألف", "ألفان", "آلاف", nbAcc("ألف")]]
];
var NB_CONSTRUCT = {};
NB_CONSTRUCT["مائتان"] = "مائتا";
NB_CONSTRUCT["ألفان"] = "ألفا";
NB_CONSTRUCT["مليونان"] = "مليونا";
NB_CONSTRUCT["ملياران"] = "مليارا";
NB_CONSTRUCT[nbAcc("ألف")] = "ألف";
NB_CONSTRUCT[nbAcc("مليون")] = "مليون";
NB_CONSTRUCT[nbAcc("مليار")] = "مليار";

function nbConstruct(words) {
  var tokens = words.split(" ");
  var last = tokens[tokens.length - 1], prefix = "";
  if (last.charAt(0) === "و" && Object.prototype.hasOwnProperty.call(NB_CONSTRUCT, last.slice(1))) { prefix = "و"; last = last.slice(1); }
  if (Object.prototype.hasOwnProperty.call(NB_CONSTRUCT, last)) tokens[tokens.length - 1] = prefix + NB_CONSTRUCT[last];
  return tokens.join(" ");
}
function nbBelow100(n, fem) {
  if (n === 0) return "";
  if (n < 10) return (fem ? NB_ONES_F : NB_ONES_M)[n];
  if (n === 10) return fem ? "عشر" : "عشرة";
  if (n === 11) return fem ? "إحدى عشرة" : "أحد عشر";
  if (n === 12) return fem ? "اثنتا عشرة" : "اثنا عشر";
  if (n < 20) { var u0 = n - 10; return fem ? NB_ONES_F[u0] + " عشرة" : NB_ONES_M[u0] + " عشر"; }
  var t = Math.floor(n / 10), u = n % 10;
  if (u === 0) return NB_TENS[t];
  var unit = u === 1 ? (fem ? "إحدى" : "واحد") : (fem ? NB_ONES_F : NB_ONES_M)[u];
  return unit + " و" + NB_TENS[t];
}
function nbBelow1000(n, fem) {
  var h = Math.floor(n / 100), r = n % 100, parts = [];
  if (h) parts.push(NB_HUNDREDS[h]);
  if (r) parts.push(nbBelow100(r, fem));
  return parts.join(" و");
}
function nbScalePhrase(g, f) {
  if (g === 1) return f[0];
  if (g === 2) return f[1];
  var words = nbBelow1000(g, false), last2 = g % 100;
  if (last2 >= 3 && last2 <= 10) return words + " " + f[2];
  if (last2 >= 11 && last2 <= 99) return words + " " + f[3];
  return nbConstruct(words) + " " + f[0];
}
function nbIntToArabic(n, fem) {
  if (!(Number.isInteger(n) && n >= 0 && n < NB_MAX)) throw new Error("n must be an integer in [0, 10^12)");
  if (n === 0) return "صفر";
  var parts = [], rem = n;
  for (var i = 0; i < NB_SCALES.length; i++) {
    var value = NB_SCALES[i][0], g = Math.floor(rem / value);
    rem = rem % value;
    if (g) parts.push(nbScalePhrase(g, NB_SCALES[i][1]));
  }
  if (rem) parts.push(nbBelow1000(rem, !!fem));
  return parts.join(" و");
}
function nbCounted(n, f, fem) {
  if (n === 0) return "صفر " + f[0];
  if (n === 1) return f[0] + " " + (fem ? "واحدة" : "واحد");
  if (n === 2) return f[1];
  var words = nbIntToArabic(n, fem), last2 = n % 100;
  if (last2 >= 3 && last2 <= 10) return words + " " + f[2];
  if (last2 >= 11 && last2 <= 99) return words + " " + f[3];
  return nbConstruct(words) + " " + f[0];
}
function nbSplitAmount(amount, decimals) {
  var s = String(amount).trim();
  if (!/^\d+(\.\d+)?$/.test(s)) throw new Error("Invalid non-negative amount: " + amount);
  var pieces = s.split(".");
  var fracRaw = (pieces[1] || "") + "0".repeat(decimals + 1);
  var keep = fracRaw.slice(0, decimals);
  var ip = parseInt(pieces[0], 10);
  var fp = parseInt(keep, 10);
  if (parseInt(fracRaw.charAt(decimals), 10) >= 5) {
    fp += 1;
    if (fp >= Math.pow(10, decimals)) { fp = 0; ip += 1; }
  }
  if (ip >= NB_MAX) throw new Error("Amount must be below 10^12");
  return [ip, fp];
}
function nbTafqeetAr(amount, code, prefix, suffix) {
  var cur = NB_CURRENCIES[String(code || "SAR").toUpperCase()];
  if (!cur) throw new Error("Unsupported currency: " + code);
  var sp = nbSplitAmount(amount, cur.d), ip = sp[0], fp = sp[1], parts = [];
  var m = cur.main, s = cur.sub;
  if (ip > 0 || fp === 0) parts.push(nbCounted(ip, nbForms(m[0], m[1], m[2]), m[3]));
  if (fp > 0) parts.push(nbCounted(fp, nbForms(s[0], s[1], s[2]), s[3]));
  var pre = prefix === undefined ? "فقط" : prefix, suf = suffix === undefined ? "لا غير" : suffix;
  return [pre, parts.join(" و"), suf].filter(function (x) { return x; }).join(" ");
}
var NB_EN_ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve",
  "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
var NB_EN_TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
function nbEnBelow1000(n) {
  var h = Math.floor(n / 100), r = n % 100, parts = [];
  if (h) parts.push(NB_EN_ONES[h] + " Hundred");
  if (r) {
    if (r < 20) parts.push(NB_EN_ONES[r]);
    else { var t = Math.floor(r / 10), u = r % 10; parts.push(NB_EN_TENS[t] + (u ? "-" + NB_EN_ONES[u] : "")); }
  }
  return parts.join(" ");
}
function nbIntToEnglish(n) {
  if (!(Number.isInteger(n) && n >= 0 && n < NB_MAX)) throw new Error("n must be an integer in [0, 10^12)");
  if (n === 0) return "Zero";
  var parts = [], rem = n, scales = [[1000000000, "Billion"], [1000000, "Million"], [1000, "Thousand"]];
  for (var i = 0; i < scales.length; i++) {
    var g = Math.floor(rem / scales[i][0]);
    rem = rem % scales[i][0];
    if (g) parts.push(nbEnBelow1000(g) + " " + scales[i][1]);
  }
  if (rem) parts.push(nbEnBelow1000(rem));
  return parts.join(" ");
}
function nbAmountInWordsEn(amount, code, suffix) {
  var cur = NB_CURRENCIES[String(code || "SAR").toUpperCase()];
  if (!cur) throw new Error("Unsupported currency: " + code);
  var sp = nbSplitAmount(amount, cur.d), ip = sp[0], fp = sp[1], parts = [];
  if (ip > 0 || fp === 0) parts.push(nbIntToEnglish(ip) + " " + (ip === 1 ? cur.en[0] : cur.en[1]));
  if (fp > 0) parts.push(nbIntToEnglish(fp) + " " + (fp === 1 ? cur.en[2] : cur.en[3]));
  var suf = suffix === undefined ? "Only" : suffix;
  return parts.join(" and ") + (suf ? " " + suf : "");
}

var NB_VAT_BPS = { SA: [1500, 2], EG: [1400, 2], AE: [500, 2], BH: [1000, 3], OM: [500, 3], JO: [1600, 3], MA: [2000, 2], TN: [1900, 3] };
var NB_IBAN_LEN = { SA: 24, AE: 23, EG: 29, BH: 22, KW: 30, QA: 29, OM: 23, JO: 30, LB: 28, TN: 24, MA: 28, IQ: 23, PS: 29, MR: 27, SD: 18, LY: 25, YE: 30, DJ: 27 };

function nbFormatMinor(minor, d) {
  var scale = Math.pow(10, d);
  var ip = Math.floor(minor / scale), fp = minor % scale;
  return ip + "." + String(fp).padStart(d, "0");
}

/**
 * Arabic amount in words for invoices and cheques (التفقيط).
 * @param {number|string} amount Amount, e.g. 1150.5
 * @param {string} currency SAR, EGP, AED, QAR, KWD, BHD, OMR, JOD, MAD or TND
 * @return {string} Arabic words
 * @customfunction
 */
function NBRAIN_TAFQEET(amount, currency) {
  return nbTafqeetAr(amount, currency || "SAR");
}

/**
 * English amount in words for bilingual invoices.
 * @param {number|string} amount Amount
 * @param {string} currency Currency code
 * @return {string} English words
 * @customfunction
 */
function NBRAIN_AMOUNT_WORDS_EN(amount, currency) {
  return nbAmountInWordsEn(amount, currency || "SAR");
}

/**
 * Exact VAT with HALF_UP rounding (SA 15%, EG 14%, AE 5%, BH 10%, OM 5%, JO 16%, MA 20%, TN 19%).
 * @param {number|string} net Net amount
 * @param {string} country Two-letter country code
 * @return {number} VAT amount
 * @customfunction
 */
function NBRAIN_VAT(net, country) {
  var cfg = NB_VAT_BPS[String(country || "SA").toUpperCase()];
  if (!cfg) throw new Error("Unsupported country: " + country);
  var sp = nbSplitAmount(net, cfg[1]);
  var minor = sp[0] * Math.pow(10, cfg[1]) + sp[1];
  var vat = Math.floor((minor * cfg[0] + 5000) / 10000);
  return Number(nbFormatMinor(vat, cfg[1]));
}

/**
 * Saudi ZATCA Phase 1 Base64 TLV QR payload (tags 1-5) with UTF-8 byte lengths.
 * @param {string} seller Seller name (Arabic supported)
 * @param {string} vatNumber 15-digit VAT number starting and ending with 3
 * @param {string|Date} timestamp ISO-8601 timestamp or date cell
 * @param {number|string} total Invoice total including VAT
 * @param {number|string} vatTotal VAT amount
 * @return {string} Base64 TLV string for the QR code
 * @customfunction
 */
function NBRAIN_ZATCA_QR(seller, vatNumber, timestamp, total, vatTotal) {
  var vat = String(vatNumber).trim();
  if (!/^3\d{13}3$/.test(vat)) throw new Error("VAT number must be 15 digits starting and ending with 3");
  var isDate = Object.prototype.toString.call(timestamp) === "[object Date]";
  var ts = isDate ? timestamp.toISOString().replace(/\.\d{3}Z$/, "Z") : String(timestamp);
  var t1 = nbSplitAmount(total, 2), t2 = nbSplitAmount(vatTotal, 2);
  var fields = [String(seller), vat, ts, nbFormatMinor(t1[0] * 100 + t1[1], 2), nbFormatMinor(t2[0] * 100 + t2[1], 2)];
  var out = [];
  for (var i = 0; i < fields.length; i++) {
    var bytes = Utilities.newBlob(fields[i]).getBytes();
    if (bytes.length > 255) throw new Error("TLV tag " + (i + 1) + " exceeds 255 bytes");
    out.push(i + 1, bytes.length);
    for (var k = 0; k < bytes.length; k++) out.push(bytes[k]);
  }
  return Utilities.base64Encode(out);
}

/**
 * ISO 13616 MOD-97 IBAN check with Arab country length validation.
 * @param {string} iban IBAN
 * @return {boolean} TRUE when valid
 * @customfunction
 */
function NBRAIN_IBAN_VALID(iban) {
  var s = String(iban || "").replace(/\s+/g, "").toUpperCase();
  if (s.length < 15 || !/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(s)) return false;
  var cc = s.slice(0, 2);
  if (NB_IBAN_LEN[cc] && s.length !== NB_IBAN_LEN[cc]) return false;
  var r = s.slice(4) + s.slice(0, 4), rem = 0;
  for (var i = 0; i < r.length; i++) {
    var ch = r.charAt(i);
    var v = (ch >= "A" && ch <= "Z") ? String(ch.charCodeAt(0) - 55) : ch;
    for (var j = 0; j < v.length; j++) rem = (rem * 10 + Number(v.charAt(j))) % 97;
  }
  return rem === 1;
}
