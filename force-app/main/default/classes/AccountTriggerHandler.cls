public class AccountTriggerHandler {
    //Branch 4 - 3 Pre Local Changes
    //Branch 4-1 Local Changes
    public static void handleBeforeInsert(List<Account> newAccountList, List<Account> oldAccountList){
        System.debug(newAccountList[0].SLA__c);
    }
}
