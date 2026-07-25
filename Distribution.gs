function getDistribution(){

  const sheet = ss.getSheetByName("GoldDistribution");

  const data = sheet.getDataRange().getValues();

  const headers = data.shift();

  const result = data.map(row => {

    let obj = {};

    headers.forEach((header,index)=>{

      obj[header]=row[index];

    });

    return obj;

  });

  return jsonResponse(result);

}

function createDistribution(data){

  const sheet = ss.getSheetByName("GoldDistribution");

  const recordID = generateRecordID(
    "GoldDistribution",
    "GD"
  );

  const timestamp = getCurrentTimestamp();

  sheet.appendRow([

    recordID,
    data.date,
    data.workerName,
    data.subWorker,
    data.quantity,
    data.purity,
    data.totalPure,
    timestamp,
    timestamp

  ]);
  
  saveWorker(data.workerName);
savePurity(data.purity);

  return jsonResponse({

  success:true,
  message:"Distribution Added",
  recordID:recordID

});

}

function updateDistribution(data){

  const sheet = ss.getSheetByName("GoldDistribution");

  const row = findRowByRecordID(
    "GoldDistribution",
    data.recordID
  );

  if(row==-1){

    return jsonResponse({
      success:false,
      message:"Record not found"
    });

  }

  sheet.getRange(row,2).setValue(data.date);
  sheet.getRange(row,3).setValue(data.workerName);
  sheet.getRange(row,4).setValue(data.subWorker);
  sheet.getRange(row,5).setValue(data.quantity);
  sheet.getRange(row,6).setValue(data.purity);
  sheet.getRange(row,7).setValue(data.totalPure);
  sheet.getRange(row,9).setValue(getCurrentTimestamp());

  return jsonResponse({
    success:true,
    message:"Distribution Updated"
  });

}

function deleteDistribution(data){

  const sheet = ss.getSheetByName("GoldDistribution");

  const row = findRowByRecordID(
    "GoldDistribution",
    data.recordID
  );

  if(row==-1){

    return jsonResponse({
      success:false,
      message:"Record not found"
    });

  }

  sheet.deleteRow(row);

  return jsonResponse({
    success:true,
    message:"Record Deleted"
  });

}