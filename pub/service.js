app.service('myserv', function() {
          this.getServiceList = function () {
    return [{"serviceName":"wm.apptio.pub:receiveAndForward","description":"Principal service to receive data from apptio to do some pre-processing before passing content onto processing service","serviceinputs":[{"inputName":"payload(wm.apptio.docs:Payload)","inputType":"Document Reference","inputComments":"no comment","required":true,"wrapperType":"--"}],"serviceoutputs":[{"outputName":"acknowledgement","outputType":"Document","outputComments":"no comment","required":true,"wrapperType":"--"}]}];
}
this.getISEndpoint = function() { 
 return 'http://johns-mbp:5555/';
}
this.getAPIList = function() { 
 return [];
}
this.getCreatedTime = function() { 
 return "31-03-2026 10:51:11 CEST";
}
this.getPackageInfo = function(){
 return{"packageName":"WmApptioConnector","displayName":"Apptio Connector for webMethods","status":"Development","tags":["connector","apptio"],"createdDate":"31-03-2026 10:38:39 CEST","version":"1.0","buildNumber":"1","description":"wM package to facilitate communication between wM and Apptio"};
}
});
