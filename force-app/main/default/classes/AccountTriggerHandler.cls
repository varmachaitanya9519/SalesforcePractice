public class AccountTriggerHandler {
    //Branch 4 - 1 Pre Local Changes
    public static void handleBeforeInsert(List<Account> newAccountList, List<Account> oldAccountList){
        System.debug(newAccountList[0].SLA__c);
    }
}
