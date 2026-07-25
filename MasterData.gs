function getWorkers() {

  const sheet = ss.getSheetByName("Workers");

  const lastRow = sheet.getLastRow();

  if (lastRow <= 1) {
    return jsonResponse([]);
  }

  const workers = sheet
    .getRange(2, 1, lastRow - 1, 1)
    .getValues()
    .flat();

  return jsonResponse(workers);

}

function getItems() {

  const sheet = ss.getSheetByName("Items");

  const lastRow = sheet.getLastRow();

  if (lastRow <= 1) {
    return jsonResponse([]);
  }

  const items = sheet
    .getRange(2, 1, lastRow - 1, 1)
    .getValues()
    .flat();

  return jsonResponse(items);

}

function getPurities() {

  const sheet = ss.getSheetByName("Purities");

  const lastRow = sheet.getLastRow();

  if (lastRow <= 1) {
    return jsonResponse([]);
  }

  const purities = sheet
    .getRange(2, 1, lastRow - 1, 1)
    .getValues()
    .flat();

  return jsonResponse(purities);

}

function saveWorker(workerName) {

  if (!workerName) return;

  const sheet = ss.getSheetByName("Workers");

  const workers = sheet
    .getRange(2, 1, Math.max(sheet.getLastRow() - 1, 0), 1)
    .getValues()
    .flat();

  if (!workers.includes(workerName)) {
    sheet.appendRow([workerName]);
  }

}

function saveItem(item) {

  if (!item) return;

  const sheet = ss.getSheetByName("Items");

  const items = sheet
    .getRange(2, 1, Math.max(sheet.getLastRow() - 1, 0), 1)
    .getValues()
    .flat();

  if (!items.includes(item)) {
    sheet.appendRow([item]);
  }

}


function savePurity(purity) {

  if (!purity) return;

  const sheet = ss.getSheetByName("Purities");

  const purities = sheet
    .getRange(2, 1, Math.max(sheet.getLastRow() - 1, 0), 1)
    .getValues()
    .flat();

  if (!purities.includes(purity)) {
    sheet.appendRow([purity]);
  }

}
