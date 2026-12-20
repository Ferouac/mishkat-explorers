/**
 * Mishkat Explorers visitor log.
 * Paste this into the sheet's Apps Script (Extensions > Apps Script),
 * then Deploy > New deployment > Web app, Execute as: Me, Who has access: Anyone.
 * The explorers send one record per visit; this script writes it to the Visits tab
 * and one row per challenge played to the Games tab.
 */
var TZ = 'Asia/Riyadh';

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var data = JSON.parse(e.postData.contents || '{}');
    var visits = data.visits || [];
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var vs = ss.getSheetByName('Visits');
    var gs = ss.getSheetByName('Games');

    // skip visits already written (a device can resend if the reply was lost)
    var last = vs.getLastRow();
    var seen = {};
    if (last > 1) {
      var from = Math.max(2, last - 3000);
      vs.getRange(from, 1, last - from + 1, 1).getValues().forEach(function (r) { seen[r[0]] = 1; });
    }

    var vRows = [], gRows = [];
    visits.forEach(function (v) {
      if (!v || !v.id || seen[v.id]) return;
      seen[v.id] = 1;
      vRows.push([
        v.id, v.explorer, v.dev, v.from, new Date(v.start), new Date(v.end), v.min,
        v.lang0, v.lang, v.langSw, v.age, v.ageSw, v.touch, v.theme, v.tour,
        v.music, v.qr, v.ch, v.gN, v.gDone, v.best, v.story, v.how, v.ver
      ]);
      (v.games || []).forEach(function (g) {
        gRows.push([v.id, v.explorer, g.game, new Date(g.start), g.sec, g.done, g.stars, g.lang, g.age]);
      });
    });

    if (vRows.length) vs.getRange(vs.getLastRow() + 1, 1, vRows.length, vRows[0].length).setValues(vRows);
    if (gRows.length) gs.getRange(gs.getLastRow() + 1, 1, gRows.length, gRows[0].length).setValues(gRows);

    return ContentService.createTextOutput(JSON.stringify({ ok: true, added: vRows.length }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('Mishkat Explorers visitor log is running.');
}
