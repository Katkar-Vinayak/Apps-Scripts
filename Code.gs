function doGet(e) {
  const action = e.parameter.action;

  switch(action || ""){

    case "getDistribution":
      return getDistribution();

    case "getCollection":
      return getCollection();

    case "getWorkers":
      return getWorkers();

    case "getItems":
      return getItems();

    case "getPurities":
      return getPurities();

    case "getDashboard":
      return getDashboard();

    case "getReports":
      return getReports();

    default:
      return jsonResponse({
        success:true,
        message:"Jewellery Tracking API Running"
      });

  }
}

function doPost(e) {

  const data = JSON.parse(e.postData.contents);

  switch(data.action){

    case "createDistribution":
      return createDistribution(data);

    case "createCollection":
      return createCollection(data);

    case "updateDistribution":
      return updateDistribution(data);

    case "deleteDistribution":
      return deleteDistribution(data);

    case "updateCollection":
      return updateCollection(data);

    case "deleteCollection":
      return deleteCollection(data);

    default:
      return jsonResponse({
        success:false,
        message:"Invalid Action"
      });

  }

}