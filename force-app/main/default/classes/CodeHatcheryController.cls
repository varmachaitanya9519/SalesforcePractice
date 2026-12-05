public with sharing class CodeHatcheryController {
    public string a;
    
    public CodeHatcheryController(String name){
        this.a = name;
    }
    @AuraEnabled(cacheable=true)
    public static List<Employee_HR_Data__c> getAccounts(){
        try {
            return [select Id,Name,Country__c,Salary__c,Employee_Number__c from Employee_HR_Data__c WITH USER_MODE ORDER BY lastmodifieddate desc Limit 10];
        } catch (Exception e) {
            throw new AuraHandledException('Error+'+e.getInaccessibleFields());
        }
        
    }
    
    //@AuraEnabled
    public  void updateAccount(){
        // update as user new Employee_HR_Data__c(Id='a045i00000TeRggAAF', Country__c='Canada');
        
    }
    
    
}