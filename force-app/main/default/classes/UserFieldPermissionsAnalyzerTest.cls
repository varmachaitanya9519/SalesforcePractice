@isTest
public class UserFieldPermissionsAnalyzerTest {

    @istest
    private static void testMethodPositive(){
        String objectName = UserFieldPermissionsAnalyzerController.returnObjectNameFromRecId('500');
        System.assertEquals(objectName,'Case');
    }
    @isTest
    private static void testMethodNegative(){
        String objectName = UserFieldPermissionsAnalyzerController.returnObjectNameFromRecId('500');
        System.assertNotEquals(objectName,'Account');
    }
    @isTest
    private static void testMethodNull(){
        String objectName = UserFieldPermissionsAnalyzerController.returnObjectNameFromRecId('101');
        System.assertEquals(objectName,'');
    }
    @isTest
    private static void testMethodException(){
        String objectName = UserFieldPermissionsAnalyzerController.returnObjectNameFromRecId('10');
        System.assertEquals(objectName,'');
    }
}