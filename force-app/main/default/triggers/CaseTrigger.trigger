trigger CaseTrigger on Case (before insert,before update, before delete,after insert,after update,after delete,after undelete) {
    if(Trigger.isBefore && Trigger.isInsert){
        System.debug('Before Insert:');
        System.debug('BI Trigger.New:'+Trigger.new); // List present without Id
        System.debug('BI Trigger.old:'+Trigger.old); // null
        System.debug('BI Trigger.newMap:'+Trigger.newMap); //null
        System.debug('BI Trigger.oldMap:'+Trigger.oldMap); //null
        
    }
    if(Trigger.isBefore && Trigger.isUpdate){
        System.debug('Before Update:');
        System.debug('BU Trigger.New:'+Trigger.new); //Present
        System.debug('BU Trigger.old:'+Trigger.old); //Present
        System.debug('BU Trigger.newMap:'+Trigger.newMap); //Present
        System.debug('BU Trigger.oldMap:'+Trigger.oldMap); //Present
        CaseTriggerHandler.beforeUpdate(Trigger.new,Trigger.old,Trigger.newMap,Trigger.oldMap);
    }
    if(Trigger.isBefore && Trigger.isDelete){
        System.debug('Before Delete:');
        System.debug('BD Trigger.New:'+Trigger.new); //null
        System.debug('BD Trigger.old:'+Trigger.old); //Present
        System.debug('BD Trigger.newMap:'+Trigger.newMap); //null
        System.debug('BD Trigger.oldMap:'+Trigger.oldMap);//Present
    }
    if(Trigger.isAfter && Trigger.isInsert){
        System.debug('After Insert:');
        System.debug('AI Trigger.New:'+Trigger.new); //Present
        System.debug('AI Trigger.old:'+Trigger.old); //null
        System.debug('AI Trigger.newMap:'+Trigger.newMap); //Present
        System.debug('AI Trigger.oldMap:'+Trigger.oldMap); //null
        //CaseTriggerHandler.beforeInsert(Trigger.new,Trigger.old,Trigger.newMap,Trigger.oldMap);
    }
    if(Trigger.isAfter && Trigger.isUpdate){
        System.debug('After Update:');
        System.debug('AU Trigger.New:'+Trigger.new); //Present
        System.debug('AU Trigger.old:'+Trigger.old); //Present
        System.debug('AU Trigger.newMap:'+Trigger.newMap); //Present
        System.debug('AU Trigger.oldMap:'+Trigger.oldMap); //Present
        CaseTriggerHandler.afterUpdate(Trigger.new,Trigger.old,Trigger.newMap,Trigger.oldMap);
    }
    if(Trigger.isAfter && Trigger.isDelete){
        System.debug('After Delete:');
        System.debug('AD Trigger.New:'+Trigger.new); //null
        System.debug('AD Trigger.old:'+Trigger.old); //Present
        System.debug('AD Trigger.newMap:'+Trigger.newMap); //null
        System.debug('AD Trigger.oldMap:'+Trigger.oldMap); //Present
    }
    if(Trigger.isAfter && Trigger.isUndelete){
        System.debug('After Undelete:');
        System.debug('AUD Trigger.New:'+Trigger.new); //Present
        System.debug('AUD Trigger.old:'+Trigger.old); //null
        System.debug('AUD Trigger.newMap:'+Trigger.newMap); //Present
        System.debug('AUD Trigger.oldMap:'+Trigger.oldMap); //null
    }

}