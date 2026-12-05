trigger AccountTrigger on Account (before insert,after update) {
    if(Trigger.isBefore && Trigger.isInsert){
        AccountTriggerHandler.handleBeforeInsert(Trigger.new,Trigger.old);
    }
    if(Trigger.isAfter && Trigger.isUpdate){
        AccountTriggerHandler.handleBeforeInsert(Trigger.new,Trigger.old);
        //GeoCodingIntegrationService.getGeoDetails();
    }
}