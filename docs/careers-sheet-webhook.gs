/**
 * Better Days — Caregiver Applicant Tracker
 *
 * 1. Create a Google Sheet named "Better Days — Caregiver Applicant Tracker".
 * 2. Extensions → Apps Script. Delete the starter code and paste this file.
 * 3. Save, then Deploy → New deployment → Type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web app URL and add it in Vercel as:
 *    CAREERS_SHEET_WEBHOOK_URL
 * 5. Redeploy the site. Submit a test application from /careers.
 *
 * After updating this script, create a new Apps Script version (Version 3)
 * and redeploy the existing web app so production picks up the change.
 *
 * Columns A–M are the original 13 intake fields. Columns N–R are live CRM
 * pipeline fields (Status, Owner, Last Contacted, Notes, Next Follow-Up).
 * ZIP Code is stored in Column S (19) so Dashboard COUNTIF formulas on
 * City (column F) keep working. Do not insert a column inside A–M.
 *
 * This script only stores hiring intake fields. It does not connect to
 * HomeHealthHub or any clinical / PHI system.
 */

var SHEET_NAME = "Applicants";
var HEADERS = [
  "Submitted At",
  "Source",
  "Full Name",
  "Phone",
  "Email",
  "City",
  "Certifications",
  "Shifts",
  "Schedule Types",
  "Reliable Transportation",
  "Experience",
  "Resume Filename",
  "Consent",
];
var DEDUP_WINDOW_MS = 10 * 60 * 1000;
var DEDUP_LOOKBACK_ROWS = 25;
var DEDUP_CACHE_TTL_SECONDS = 600;
var EMAIL_COLUMN = 5;
var PHONE_COLUMN = 4;
var SUBMITTED_AT_COLUMN = 1;
var ZIP_COLUMN = 19;

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    var payload = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    var sheet = getApplicantSheet_();

    if (isDuplicateApplicant_(sheet, payload)) {
      return json_({ ok: true, deduplicated: true });
    }

    sheet.appendRow([
      payload.submittedAt || new Date().toISOString(),
      payload.source || "direct",
      payload.fullName || "",
      payload.phone || "",
      payload.email || "",
      payload.city || "",
      joinList_(payload.certifications),
      joinList_(payload.shifts),
      joinList_(payload.scheduleTypes),
      payload.reliableTransportation || "",
      payload.experience || "",
      payload.resumeFilename || "",
      payload.consent ? "Yes" : "No",
    ]);

    var newRow = sheet.getLastRow();
    ensureZipHeader_(sheet);
    if (payload.zipCode) {
      sheet.getRange(newRow, ZIP_COLUMN).setValue(String(payload.zipCode));
    }

    rememberApplicant_(payload);
    return json_({ ok: true });
  } catch (error) {
    return json_({ ok: false, error: String(error) });
  } finally {
    try {
      lock.releaseLock();
    } catch (releaseError) {
      // Ignore unlock failures after a timeout or if the lock was never acquired.
    }
  }
}

function doGet() {
  return json_({ ok: true, service: "Better Days Caregiver Applicant Tracker" });
}

function getApplicantSheet_() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  ensureZipHeader_(sheet);
  return sheet;
}

function ensureZipHeader_(sheet) {
  var headerCell = sheet.getRange(1, ZIP_COLUMN);
  if (!String(headerCell.getValue() || "").trim()) {
    headerCell.setValue("ZIP Code");
  }
}

function isDuplicateApplicant_(sheet, payload) {
  var email = normalizeEmail_(payload.email);
  var phone = normalizePhone_(payload.phone);
  if (!email && !phone) return false;

  if (cacheHasApplicant_(email, phone)) {
    return true;
  }

  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return false;

  var startRow = Math.max(2, lastRow - DEDUP_LOOKBACK_ROWS + 1);
  var numRows = lastRow - startRow + 1;
  var values = sheet.getRange(startRow, 1, numRows, HEADERS.length).getValues();
  var cutoff = Date.now() - DEDUP_WINDOW_MS;

  for (var i = values.length - 1; i >= 0; i--) {
    var row = values[i];
    var submittedAt = parseSubmittedAt_(row[SUBMITTED_AT_COLUMN - 1]);
    if (!submittedAt || submittedAt < cutoff) continue;

    var rowEmail = normalizeEmail_(row[EMAIL_COLUMN - 1]);
    var rowPhone = normalizePhone_(row[PHONE_COLUMN - 1]);
    if ((email && rowEmail && email === rowEmail) || (phone && rowPhone && phone === rowPhone)) {
      return true;
    }
  }

  return false;
}

function rememberApplicant_(payload) {
  var cache = CacheService.getScriptCache();
  var email = normalizeEmail_(payload.email);
  var phone = normalizePhone_(payload.phone);
  if (email) cache.put("email:" + email, "1", DEDUP_CACHE_TTL_SECONDS);
  if (phone) cache.put("phone:" + phone, "1", DEDUP_CACHE_TTL_SECONDS);
}

function cacheHasApplicant_(email, phone) {
  var cache = CacheService.getScriptCache();
  if (email && cache.get("email:" + email)) return true;
  if (phone && cache.get("phone:" + phone)) return true;
  return false;
}

function normalizeEmail_(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

function normalizePhone_(value) {
  var digits = String(value || "").replace(/\D/g, "");
  if (digits.length === 11 && digits.charAt(0) === "1") {
    return digits.substring(1);
  }
  return digits;
}

function parseSubmittedAt_(value) {
  if (!value && value !== 0) return 0;
  if (Object.prototype.toString.call(value) === "[object Date]") {
    var dateMs = value.getTime();
    return isNaN(dateMs) ? 0 : dateMs;
  }
  var parsed = new Date(value).getTime();
  return isNaN(parsed) ? 0 : parsed;
}

function joinList_(value) {
  if (!value) return "";
  if (Object.prototype.toString.call(value) === "[object Array]") {
    return value.join(", ");
  }
  return String(value);
}

function json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
