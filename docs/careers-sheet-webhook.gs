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

function doPost(e) {
  try {
    var payload = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    var sheet = getApplicantSheet_();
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

    return json_({ ok: true });
  } catch (error) {
    return json_({ ok: false, error: String(error) });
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
  return sheet;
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
