@isTest
public class CaseTriggerTest {
    
    @isTest
    public static void testBeforeUpdate(){
        
       Employee_HR_Data__c e =  new Employee_HR_Data__c();
       e.Country__c ='India';
        e.Phone_No__c = '91';
        insert e;
        
        
        User u = new User(FirstName ='ABC',LastName='sdfsd',UserName='sdkjbfd@gmail.com.test',ProfileId='00e5i0000057WFjAAM',Email='abc@gmail.com', Alias='23', TimeZoneSidKey='America/Los_Angeles', LocaleSidKey=	'en_US', EmailEncodingKey='UTF-8', LanguageLocaleKey='en_US');
        System.runAs(u){
            
            Employee_HR_Data__c ee = [select id,name,Country__c,Salary__c from Employee_HR_Data__c limit 1];
            System.debug(ee);
        }
        
    }

}