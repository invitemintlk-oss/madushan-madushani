/**
 * Madushan & Madushani — Google Apps Script backend for RSVP.
 *
 * Paste this whole file into Extensions > Apps Script > Code.gs of the sheet:
 * https://docs.google.com/spreadsheets/d/1RaNXlhbSbWMMpeihf68edq1HuL7HeOL2Invj1ro4vR8/edit
 *
 * Run `setupSheet` once from the editor to create the "RSVP" tab with headers.
 * It is also created automatically on the first submission.
 */

var SPREADSHEET_ID = '1RaNXlhbSbWMMpeihf68edq1HuL7HeOL2Invj1ro4vR8';
var SHEET_NAME = 'RSVP';

var HEADERS = ['Timestamp', 'Full Name', 'Attendance', 'Adults', 'Children', 'Total Guests', 'Note for the Couple', 'Invited As', 'Seats Reserved', 'Invited By'];
var FIELDS = ['name', 'attendance', 'adults', 'children', 'guests', 'note', 'invitedAs', 'seatsReserved', 'invitedBy'];
var WIDTHS = [170, 200, 140, 80, 80, 110, 360, 200, 120, 160];

var HEADER_BG = '#A8833F';
var HEADER_FG = '#FFFFFF';

/** Receives RSVP submissions from the website. */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var payload = parsePayload_(e);
    if (!payload.name) {
      return jsonResponse_({ ok: false, error: 'Name is required.' });
    }

    var sheet = getOrCreateSheet_();
    var row = [new Date()];
    for (var i = 0; i < FIELDS.length; i++) {
      row.push(sanitize_(payload[FIELDS[i]]));
    }
    sheet.appendRow(row);

    return jsonResponse_({ ok: true, row: sheet.getLastRow() });
  } catch (error) {
    return jsonResponse_({ ok: false, error: String(error && error.message ? error.message : error) });
  } finally {
    lock.releaseLock();
  }
}

/** Health check: open the Web App URL in a browser to confirm it is running. */
function doGet() {
  return jsonResponse_({ ok: true, message: 'Madushan & Madushani RSVP endpoint is running.' });
}

/** Run once from the Apps Script editor to create the RSVP tab with headers. */
function setupSheet() {
  getOrCreateSheet_();
}

function getOrCreateSheet_() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    var cols = HEADERS.length;
    sheet.getRange(1, 1, 1, cols)
      .setValues([HEADERS])
      .setFontWeight('bold')
      .setBackground(HEADER_BG)
      .setFontColor(HEADER_FG)
      .setHorizontalAlignment('center');
    sheet.setFrozenRows(1);
    sheet.getRange('A:A').setNumberFormat('yyyy-mm-dd hh:mm:ss');
    for (var c = 1; c <= cols; c++) {
      sheet.setColumnWidth(c, WIDTHS[c - 1]);
    }
    sheet.getRange(1, 1, sheet.getMaxRows(), cols).setWrap(true).setVerticalAlignment('top');
  }

  return sheet;
}

function parsePayload_(e) {
  var params = (e && e.parameter) || {};
  if (Object.keys(params).length > 0) return params;

  var contents = e && e.postData && e.postData.contents ? e.postData.contents : '';
  if (!contents) return {};

  try {
    return JSON.parse(contents);
  } catch (_error) {
    var out = {};
    var pairs = String(contents).split('&');
    for (var i = 0; i < pairs.length; i++) {
      if (!pairs[i]) continue;
      var idx = pairs[i].indexOf('=');
      var key = idx >= 0 ? pairs[i].slice(0, idx) : pairs[i];
      var value = idx >= 0 ? pairs[i].slice(idx + 1) : '';
      out[decodeURIComponent(key.replace(/\+/g, ' '))] = decodeURIComponent(value.replace(/\+/g, ' '));
    }
    return out;
  }
}

/** Prevents values like "=HYPERLINK(...)" from being run as sheet formulas. */
function sanitize_(value) {
  var str = String(value == null ? '' : value).trim().slice(0, 2000);
  return /^[=+\-@]/.test(str) ? "'" + str : str;
}

function jsonResponse_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
