import { LightningElement, wire } from 'lwc';
import getAccounts from '@salesforce/apex/CodeHatcheryController.getAccounts';

const columns = [
    { label: 'Id', fieldName: 'Id',type: 'text' },
    { label: 'Name', fieldName: 'Name',type: 'text' },
    { label: 'Country', fieldName: 'Country__c',type: 'text'}
    // { label: 'Expiration Date', fieldName: 'SLAExpirationDate__c', type: 'date' },
    // { label: 'No of Location', fieldName: 'NumberofLocations__c',type : 'number' },
];
export default class CodeHatcheryLWC extends LightningElement {
    resdata;
    columns= columns;

    //Try importing a class
    // try declaring function 
    a = {Name : "Chaitanya", changeName : function(namechange){this.Name = namechange}}
    

    handleClick(){

        getAccounts()
            .then(result => {
                this.resdata = result;
                console.log(result);
                this.a.changeName("Yarakaraju");
                console.log('CSK:',JSON.stringify(this.a));
                
            })
            .catch(error => {
                console.error('ERR:',error);
            });


    }
    aa = tiger => tiger+2;
    
    handlefunction(){
        try{
            window.abc = 'Helloooo';
            let tiger = 10;
            console.log("Yes");
            let b = this.aa(tiger);
            console.log('OUTPUT : ',b);
        }catch(error){
            console.error('Error : ',error);
        }
        
    }

    handletimefunction(){
        for(let i=1;i<=5;i++){
            setTimeout(() => {
                console.log(i);
            }, i*1000);

        }
    }
}