/*
 * Daily reels inbox bridge (Google Apps Script web app).
 *
 * The daily routine saves each day's feed as "daily-reels-YYYY-MM-DD.json" in the Drive folder
 * "Daily reels inbox". This script hands one of those files to the GitHub Action that publishes it.
 *
 * It is read-only: it never writes, moves, shares or deletes anything, and it reads only that one folder.
 * It answers only callers that send the secret key, which setup() creates and keeps in Script Properties.
 * The key is in no file and no repo; GitHub holds it inside the secret DAILY_REELS_INBOX_URL.
 *
 * Calls (GET):  ?key=KEY             newest day in the folder
 *               ?key=KEY&date=DATE   that day (newest copy if the routine saved it twice)
 * Answers: the file's JSON, or the plain words "none" (no such file) or "denied" (wrong or missing key).
 */
const FOLDER_ID = '1P26X1FVUrgY979Cxv_HeG7wsgtW0L2Z5';
const NAME = /^daily-reels-(\d{4}-\d{2}-\d{2})\.json$/;

function setup() {
  const props = PropertiesService.getScriptProperties();
  let key = props.getProperty('KEY');
  if (!key) {
    key = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '');
    props.setProperty('KEY', key);
  }
  DriveApp.getFolderById(FOLDER_ID).getName(); // checks the folder is reachable (asks for Drive permission once)
  const url = ScriptApp.getService().getUrl();
  if (!url) {
    Logger.log('Deploy it first: Deploy > New deployment > Web app. Then run setup again.');
    return;
  }
  if (/\/dev$/.test(url)) {
    // the editor sometimes reports the test address: then build the line from the deployment's own address
    Logger.log('Copy the Web app URL from Deploy > Manage deployments (it ends in /exec) and add this after it: ?key=' + key);
    return;
  }
  Logger.log(url + '?key=' + key);
}

function doGet(e) {
  const key = PropertiesService.getScriptProperties().getProperty('KEY');
  const q = (e && e.parameter) || {};
  if (!key || q.key !== key) return text_('denied');
  const want = /^\d{4}-\d{2}-\d{2}$/.test(q.date || '') ? q.date : null;
  const files = DriveApp.getFolderById(FOLDER_ID).getFiles();
  let best = null, bestDate = '';
  while (files.hasNext()) {
    const f = files.next();
    const m = NAME.exec(f.getName());
    if (!m || f.isTrashed() || (want && m[1] !== want)) continue;
    const newer = m[1] > bestDate || (m[1] === bestDate && best && f.getLastUpdated() > best.getLastUpdated());
    if (!best || newer) { best = f; bestDate = m[1]; }
  }
  if (!best) return text_('none');
  return ContentService.createTextOutput(best.getBlob().getDataAsString('UTF-8'))
    .setMimeType(ContentService.MimeType.JSON);
}

function text_(s) {
  return ContentService.createTextOutput(s).setMimeType(ContentService.MimeType.TEXT);
}
