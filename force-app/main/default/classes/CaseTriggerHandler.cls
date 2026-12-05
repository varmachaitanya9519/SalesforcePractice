public class CaseTriggerHandler {

    public static void afterUpdate(List<Case> newList,List<Case> oldList,Map<Id,Case> caseNewMap,Map<Id,Case> caseOldMap){
        List<Task> insertTaskList = new List<Task>();
        for(Case c: newList){
            if(c.Priority == 'High'){
                insertTaskList.add(new Task(Subject ='High Priority Case '+c.Subject ,WhatId =c.Id ));
            }
        }   
        
        insert insertTaskList;
                
    }
    
    public static void beforeUpdate(List<Case> newList,List<Case> oldList,Map<Id,Case> caseNewMap,Map<Id,Case> caseOldMap){
        for(Case c : newList)  {
            if(c.Product__c == 'GC5020' && caseOldMap.get(c.Id).Product__c=='GC3060'){
                c.Priority = 'High';
            }            
        }
        
        
    }
}