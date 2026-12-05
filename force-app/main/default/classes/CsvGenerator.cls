public class CsvGenerator {
    public static Blob generateCsv() {
        List<Account> accounts = [SELECT Id, Name, Industry FROM Account];
        
        String csvHeader = 'Id,Name,Industry\n';
        String csvContent = csvHeader;
        
        for (Account acc : accounts) {
            csvContent += acc.Id + ',' + acc.Name + ',' + acc.Industry + '\n';
        }
        
        Blob csvBlob = Blob.valueOf(csvContent);
        return csvBlob;
    }

    public static void saveCsvToFile() {
        Blob csvBlob = generateCsv();

        ContentVersion contentVersion = new ContentVersion();
        contentVersion.Title = 'Accounts CSV';
        contentVersion.PathOnClient = 'Accounts.csv';
        contentVersion.VersionData = csvBlob;
        contentVersion.IsMajorVersion = true;
        
        insert contentVersion;
    }
}