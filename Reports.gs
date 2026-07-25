function getDashboard(){

  const distributionSheet = ss.getSheetByName("GoldDistribution");
  const collectionSheet = ss.getSheetByName("JewelleryCollection");

  const distributionCount = Math.max(distributionSheet.getLastRow() - 1, 0);
  const collectionCount = Math.max(collectionSheet.getLastRow() - 1, 0);

  return jsonResponse({
    totalDistributions: distributionCount,
    totalCollections: collectionCount
  });

}

function getReports(){

  return jsonResponse({
    message: "Reports API Ready"
  });

}