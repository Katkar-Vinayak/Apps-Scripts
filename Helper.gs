const ss = SpreadsheetApp.getActiveSpreadsheet();

function jsonResponse(data){
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function getCurrentTimestamp(){

  return Utilities.formatDate(
    new Date(),
    "Asia/Kolkata",
    "dd/MM/yyyy HH:mm:ss"
  );

}

function generateRecordID(sheetName, prefix) {

  const sheet = ss.getSheetByName(sheetName);

  const lastRow = sheet.getLastRow();

  if (lastRow <= 1) {
    return prefix + "0001";
  }

  const lastID = String(sheet.getRange(lastRow, 1).getValue());

  const number = parseInt(lastID.replace(prefix, "")) || 0;

  return prefix + Utilities.formatString("%04d", number + 1);

}

function findRowByRecordID(sheetName, recordID) {

  const sheet = ss.getSheetByName(sheetName);
  const data = sheet.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == recordID) {
      return i + 1;
    }
  }

  return -1;
}