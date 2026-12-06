public class AccountTriggerHandler {
    //Branch Repo 4-C2 Changes
    //Branch Repo 4 Changes
    public static void handleBeforeInsert(List<Account> newAccountList, List<Account> oldAccountList){
        System.debug(newAccountList[0].SLA__c);
    }
}
