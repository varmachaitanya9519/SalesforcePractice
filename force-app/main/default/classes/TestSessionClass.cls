public class TestSessionClass {
  
    
    public static void beforeInsert(){
        if(Trigger.isExecuting){
            System.debug('Test');
        }else{
            System.debug(' No Test');
        }
        
    }
    
    public static void afterInsert(){
        if(Trigger.isExecuting){
            System.debug('Test');
        }else{
            System.debug(' No Test');
        }
        
    }
}