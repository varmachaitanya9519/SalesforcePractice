public class FlowApexSample {
    
    @InvocableMethod(label='Get Account Names' description='Returns the list of account' category='Custom Apex category')
    public static void getAccounts(List<String> abc){
        System.debug('Flow is called from Apex');
        insert new Account(Name='CSK ABC zzz');
    }
    

}