public with sharing class GeoCodingIntegrationService {
    public static void getGeoDetails(){
        HttpRequest req = new HttpRequest();
        Http http = new Http();
        req.setEndpoint('https://api.opencagedata.com/geocode/v1/json?key=b9e37f78d862418699ca89d7ba0e898f&q=52.3877830%2C9.7334394&pretty=1');
        req.setHeader('Content-Type', 'application/json');
        req.setMethod('GET');
        HttpResponse res = http.send(req);
        System.debug('res status'+res.getStatus());
        System.debug('res status code'+res.getStatusCode());
        System.debug('res body'+res.getBody());
    }
}