import { LightningElement, track } from 'lwc';
import getObjectName from '@salesforce/apex/UserFieldPermissionsAnalyzerController.returnObjectNameFromRecId';
import getPermissionDetails from '@salesforce/apex/UserFieldPermissionsAnalyzerController.getPermissionDetails';
import updatePermission from '@salesforce/apex/UserFieldPermissionsAnalyzerController.updatePermission';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

const fieldPermissionOptions = [
  { label: 'Read', value: 'Read' },
  { label: 'Edit', value: 'Edit' }
];

const objectPermissionOptions = [
  { label: 'Read', value: 'Read' },
  { label: 'Create', value: 'Create' },
  { label: 'Edit', value: 'Edit' },
  { label: 'Delete', value: 'Delete' },
  { label: 'View All', value: 'View All' },
  { label: 'Modify All', value: 'Modify All' }
];

const orgOrUserLevelOptions = [
  { label: 'User', value: 'User' },
  { label: 'Org Wide', value: 'OrgWide' }
];

const getObjectByOptions = [
  { label: 'Record Id', value: 'recordId' },
  { label: 'Search by Object Name', value: 'objName' }
];

export default class UserFieldPermissionsAnalyzer extends LightningElement {
  /***********************************************************************
   * 1. Code Optimization                                                         - Complete
   * 
   * 2. Same as previous only  functionality checking for permission set  and not - 
   *    for profile and PSG(if permission set part of psg is not in individual 
   *    permissin set)
   * 
   * 3. Fix data of screen toggle between field and object page                    - Complete
   * 
   * 4. Dispatch event as reusable and use in all catch blocks.                    - Complete
   * 
   * 5. Object name we are have option to select by id need to remove it.          - Complete
   * 
   * 6. Getting error when changeing value at profile level for object permissions - Complete - Not issue as earlier i was updating standard profile permissions
   * 
   * 7. Display object name that the permissions are reterived                     - Complete
   * 
   * 8. Required fields are not checking before search                             -
   * 
   * 9. 503 to else condition code checking all but the permissions but in         - Complete
   *    save object is we are not having all the permissions 
   * 
   * 10. Lets say if Record Id is passed and we get relavent Object Name, then     - Complete
   *     show object name on UI
   * 
   * 11. Colour the background only if changes are detected.(Chnaged the 
   *     logic to on each perm change call the final save obj gen and get the Id)  - Complete
   * 
   * 12. read,edit,del,create PermObjGen combine into 1                            - Complate
   * 
   * 13. Change JSONtoApex Class to new Wrapper class                              - Complete
   * 
   * 14. Disable standard profiles and namespace items                             - 
   * 
   * 15. Order by permission set names and profile names                           - Complete
   * 
   * 16. Get Object - Account - Org wide -Read- Giving 2 sys admin records         -
   * 
   */

  fieldPermissionOptions = fieldPermissionOptions;
  objectPermissionOptions = objectPermissionOptions;
  permissionOptions = fieldPermissionOptions;
  orgOrUserLevelOptions = orgOrUserLevelOptions;
  getObjectByOptions = getObjectByOptions;
  permissionValue = 'Read';
  orgOrUserLevelValue = 'User';
  showUserId = true;
  showRecIdField = false;
  showObjectField = false;
  showObjData = false;
  userId = '';
  PlaceholderUser = 'Type User Name here...';
  PlaceholderField = 'Type Field Name here...';
  PlaceholderObject = 'Type Object Name here...';
  getObjectByValue = '';
  objectNamevalue = null;
  fieldNameValue = '';
  fieldNameValueOnUI=null;
  fieldPage = true;
  navBtnLabel = 'Go to object page';
  permissionLabel = 'Field Permissions';
  @track permissionSetGroupDetails = null;
  @track permissionSetDetails = null;
  @track profileDetails = null;
  @track updatePermissionsEditPS = [];
  @track updatePermissionsReadPS = [];
  @track updatePermissionsCreatePS = [];
  @track updatePermissionsDeletePS = [];
  @track updatePermissionsViewAllPS = [];
  @track updatePermissionsMdfyAllPS = [];
  @track readEditObjsCombined = [];
  @track clonePsDetails = null;
  @track clonePsgDetails = null;
  @track profileUserAssignedTo;
  @track defaultSectionName = ['Permission Sets', 'Permission Set Groups','Profile'];
  @track spinner = false;

  togglePages(){
    this.fieldNameValueOnUI = null;
    this.fieldNameValue = null;
    this.fieldPage = !this.fieldPage;
    this.navBtnLabel = this.fieldPage === true ? 'Go to object page' : 'Go to Field page';
    this.permissionOptions = this.fieldPage === true ? this.fieldPermissionOptions : objectPermissionOptions;
    this.permissionLabel = this.fieldPage === true ? 'Field Permissions' : 'Object Permissions';
    this.clonePsDetails = null;
    this.clonePsgDetails = null;
    this.cloneProfileDetails = null;
    this.updatePermissionsCreatePS = [];
    this.updatePermissionsDeletePS = [];
    this.updatePermissionsEditPS = [];
    this.updatePermissionsMdfyAllPS = [];
    this.updatePermissionsReadPS = [];
    this.updatePermissionsViewAllPS = [];
    this.readEditObjsCombined = [];
    this.showObjData = false;
  }

  handleRecIdChange(event) {
    if (event.detail.value.length === 3 || event.detail.value.length === 15 || event.detail.value.length === 18) {
      getObjectName({ recId: event.detail.value })
        .then(result => {
          this.objectNamevalue = result;
        })
        .catch(error => {
          this.dispatchToastMessage('Error: Get Obj Rec:',error.body.message,'error');
        });
    }
  }

  handleFieldPermissionChange(event) {
    this.permissionValue = event.detail.value;
  }

  onUserSelection(event) {
    this.userId = event.detail.selectedRecordId;
  }

  onFieldSelection(event) {
    this.fieldNameValue = event.detail.selectedRecordId;
  }

  onObjectSelection(event) {
    this.objectNamevalue = event.detail.selectedRecordId;
  }

  handleUserOrOrgChange(event) {
    this.orgOrUserLevelValue = event.detail.value;
    this.showUserId = this.orgOrUserLevelValue === 'OrgWide' ? false : true;
  }

  handlegetObjectByChange(event) {
    if (event.detail.value === 'recordId') {
      this.showRecIdField = true;
      this.showObjectField = false;
    } else {
      this.showObjectField = true;
      this.showRecIdField = false;
    }
  }

  handleGetDetails() {

    this.getPsDetails();
  }

  handleCheckBoxes(perRecId,permission,value){
    this.template.querySelectorAll('[data-option=\'' + perRecId +permission+'\']').forEach(checkbox => {
      checkbox.checked = value;
    });
  }

  permissionObjGen(psId,latestValue,permObjArray,permission){
    permObjArray = [{ "FieldPermissionId": psId, [permission]: latestValue }, ...permObjArray];
    permObjArray = permObjArray.map(item => {
      return item.FieldPermissionId === psId ? { ...item, ...{ "FieldPermissionId": psId, [permission]: latestValue } } : item;
    });
    return Array.from(new Map(permObjArray.map(obj => [JSON.stringify(obj), obj])).values());
  }
  
  handleReadChange(event) {
    let latestValue = event.target.checked;
    let psId = event.target.name;

    this.handleCheckBoxes(psId,'Read',latestValue);
    this.updatePermissionsReadPS = this.permissionObjGen(psId,latestValue,this.updatePermissionsReadPS,"Read");
    if (!latestValue) {
      this.handleCheckBoxes(psId,'Edit',latestValue);
      this.updatePermissionsEditPS = this.permissionObjGen(psId,latestValue,this.updatePermissionsEditPS,"Edit");
      if (!this.fieldPage) {
        this.handleCheckBoxes(psId,'Create',latestValue);
        this.handleCheckBoxes(psId,'Delete',latestValue);
        this.handleCheckBoxes(psId,'ViewAll',latestValue);
        this.handleCheckBoxes(psId,'ModifyAll',latestValue);
        this.updatePermissionsCreatePS = this.permissionObjGen(psId,latestValue,this.updatePermissionsCreatePS,"Create");
        this.updatePermissionsDeletePS = this.permissionObjGen(psId,latestValue,this.updatePermissionsDeletePS,"Delete");
        this.updatePermissionsViewAllPS = this.permissionObjGen(psId,latestValue,this.updatePermissionsViewAllPS,"ViewAll");
        this.updatePermissionsMdfyAllPS = this.permissionObjGen(psId,latestValue,this.updatePermissionsMdfyAllPS,"ModifyAll");
      }
    }
    this.genSaveObj();
  }

  handleEditChange(event) {
    let latestValue = event.target.checked;
    let psId = event.target.name;

    this.handleCheckBoxes(psId,'Edit',latestValue);
    this.updatePermissionsEditPS = this.permissionObjGen(psId,latestValue,this.updatePermissionsEditPS,"Edit");
    if (latestValue) {
      this.handleCheckBoxes(psId,'Read',latestValue);
      this.updatePermissionsReadPS = this.permissionObjGen(psId,latestValue,this.updatePermissionsReadPS,"Read");
    } 
    if(!latestValue && !this.fieldPage) {
      this.handleCheckBoxes(psId,'Delete',latestValue);
      this.handleCheckBoxes(psId,'ModifyAll',latestValue);
      this.updatePermissionsDeletePS = this.permissionObjGen(psId,latestValue,this.updatePermissionsDeletePS,"Delete");
      this.updatePermissionsMdfyAllPS = this.permissionObjGen(psId,latestValue,this.updatePermissionsMdfyAllPS,"ModifyAll");
    }
    this.genSaveObj();
  }

  handleCreateChange(event){
    let latestValue = event.target.checked;
    let psId = event.target.name;

    this.handleCheckBoxes(psId,'Create',latestValue);
    this.updatePermissionsCreatePS = this.permissionObjGen(psId,latestValue,this.updatePermissionsCreatePS,"Create");
    if (latestValue) {
      this.handleCheckBoxes(psId,'Read',latestValue);
      this.updatePermissionsReadPS = this.permissionObjGen(psId,latestValue,this.updatePermissionsReadPS,"Read");
    }
    this.genSaveObj();
  }

  handleDeleteChange(event){
    let latestValue = event.target.checked;
    let psId = event.target.name;

    this.handleCheckBoxes(psId,'Delete',latestValue);
    this.updatePermissionsDeletePS = this.permissionObjGen(psId,latestValue,this.updatePermissionsDeletePS,"Delete");
    if (!latestValue) {
      this.handleCheckBoxes(psId,'ModifyAll',latestValue);
      this.updatePermissionsMdfyAllPS = this.permissionObjGen(psId,latestValue,this.updatePermissionsMdfyAllPS,"ModifyAll");
    }

    if (latestValue) {
      this.handleCheckBoxes(psId,'Read',latestValue);
      this.handleCheckBoxes(psId,'Edit',latestValue);
      this.updatePermissionsReadPS = this.permissionObjGen(psId,latestValue,this.updatePermissionsReadPS,"Read");
      this.updatePermissionsEditPS = this.permissionObjGen(psId,latestValue,this.updatePermissionsEditPS,"Edit");
    }
    this.genSaveObj();    
  }

  handleViewAllChange(event){
    let latestValue = event.target.checked;
    let psId = event.target.name;

    this.handleCheckBoxes(psId,'ViewAll',latestValue);
    this.updatePermissionsViewAllPS = this.permissionObjGen(psId,latestValue,this.updatePermissionsViewAllPS,"ViewAll");
    if(!latestValue) {
      this.handleCheckBoxes(psId,'ModifyAll',latestValue);
      this.updatePermissionsMdfyAllPS = this.permissionObjGen(psId,latestValue,this.updatePermissionsMdfyAllPS,"ModifyAll");
    }
    if (latestValue) {
      this.handleCheckBoxes(psId,'Read',latestValue);
      this.updatePermissionsReadPS = this.permissionObjGen(psId,latestValue,this.updatePermissionsReadPS,"Read");
    }
    this.genSaveObj();
  }

  handleModifyAllChange(event){
    let latestValue = event.target.checked;
    let psId = event.target.name;

    this.handleCheckBoxes(psId,'ModifyAll',latestValue);
    this.updatePermissionsMdfyAllPS = this.permissionObjGen(psId,latestValue,this.updatePermissionsMdfyAllPS,"ModifyAll");
    if (latestValue) {
      this.handleCheckBoxes(psId,'Delete',latestValue);
      this.handleCheckBoxes(psId,'ViewAll',latestValue);
      this.handleCheckBoxes(psId,'Read',latestValue);
      this.handleCheckBoxes(psId,'Edit',latestValue);
      this.updatePermissionsDeletePS = this.permissionObjGen(psId,latestValue,this.updatePermissionsDeletePS,"Delete");
      this.updatePermissionsViewAllPS = this.permissionObjGen(psId,latestValue,this.updatePermissionsViewAllPS,"ViewAll");
      this.updatePermissionsReadPS = this.permissionObjGen(psId,latestValue,this.updatePermissionsReadPS,"Read");
      this.updatePermissionsEditPS = this.permissionObjGen(psId,latestValue,this.updatePermissionsEditPS,"Edit");
    }
    this.genSaveObj();
  }

  genSaveObj(){
    try {
      let readEditObjs = this.fieldPage ?  [...this.updatePermissionsEditPS, ...this.updatePermissionsReadPS] : [...this.updatePermissionsEditPS, ...this.updatePermissionsReadPS, ...this.updatePermissionsCreatePS, ...this.updatePermissionsDeletePS, ...this.updatePermissionsViewAllPS, ...this.updatePermissionsMdfyAllPS];
      this.readEditObjsCombined = readEditObjs.reduce((acc, curr) => {
        let existingItem = acc.find(item => item.FieldPermissionId === curr.FieldPermissionId);
        if (existingItem) {
          Object.assign(existingItem, curr);
        } else {
          acc.push(curr);
        }
        return acc;
      }, []);
      
      if (this.fieldPage) {
        for (let i = 0; i < this.readEditObjsCombined.length; i++) {
          let subObj = this.readEditObjsCombined[i];
          let index = this.permissionSetDetails.findIndex(obj => (obj.Id === subObj.FieldPermissionId) && (obj.PermissionsRead === subObj.Read) && (obj.PermissionsEdit === subObj.Edit));
          if (index !== -1) {
            this.readEditObjsCombined.splice(i, 1);
            i--;
          }
        }
      } else{
        for (let i = 0; i < this.readEditObjsCombined.length; i++) {
          let subObj = this.readEditObjsCombined[i];
          let index = this.permissionSetDetails.findIndex(obj => (obj.Id === subObj.FieldPermissionId) && (('Read' in subObj) ? obj.PermissionsRead === subObj.Read : true) && (('Edit' in subObj) ? obj.PermissionsEdit === subObj.Edit : true) && (('Create' in subObj) ? obj.PermissionsCreate === subObj.Create : true) && (('Delete' in subObj) ? obj.PermissionsDelete === subObj.Delete : true) && (('ViewAll' in subObj) ? obj.PermissionsViewAllRecords === subObj.ViewAll : true)  && (('ModifyAll' in subObj) ? obj.PermissionsModifyAllRecords === subObj.ModifyAll : true));          
          if (index !== -1) {            
            this.readEditObjsCombined.splice(i, 1);
            i--;
          }
        }
      }

      this.template.querySelectorAll('tr').forEach(curr => {
        curr.style.backgroundColor = 'white';
      });
      if (this.readEditObjsCombined.length > 0) {
        const PermIds = this.readEditObjsCombined.map(item => item.FieldPermissionId);
        PermIds.forEach(currentItem => {
          this.template.querySelectorAll('tr[data-style=\'' +currentItem+'\']').forEach(curr => {
            curr.style.backgroundColor = '#F9E3B6';
            // console.log('curr::',curr);
            // console.log('curr::',curr.getAttribute('data-style'));
          });
        });
      }
    } catch (error) {
      this.dispatchToastMessage('Error:', error.message, 'error');
    }

  }
  

  handleSave() {
    try {
      // let readEditObjs = this.fieldPage ?  [...this.updatePermissionsEditPS, ...this.updatePermissionsReadPS] : [...this.updatePermissionsEditPS, ...this.updatePermissionsReadPS, ...this.updatePermissionsCreatePS, ...this.updatePermissionsDeletePS, ...this.updatePermissionsViewAllPS, ...this.updatePermissionsMdfyAllPS];
      // let readEditObjsCombined = readEditObjs.reduce((acc, curr) => {
      //   let existingItem = acc.find(item => item.FieldPermissionId === curr.FieldPermissionId);
      //   if (existingItem) {
      //     Object.assign(existingItem, curr);
      //   } else {
      //     acc.push(curr);
      //   }
      //   return acc;
      // }, []);
      
      // if (this.fieldPage) {
      //   for (let i = 0; i < readEditObjsCombined.length; i++) {
      //     let subObj = readEditObjsCombined[i];
      //     let index = this.permissionSetDetails.findIndex(obj => (obj.Id === subObj.FieldPermissionId) && (obj.PermissionsRead === subObj.Read) && (obj.PermissionsEdit === subObj.Edit));
      //     if (index !== -1) {
      //       readEditObjsCombined.splice(i, 1);
      //       i--;
      //     }
      //   }
      // } else{
      //   for (let i = 0; i < readEditObjsCombined.length; i++) {
      //     let subObj = readEditObjsCombined[i];
      //     let index = this.permissionSetDetails.findIndex(obj => (obj.Id === subObj.FieldPermissionId) && (('Read' in subObj) ? obj.PermissionsRead === subObj.Read : true) && (('Edit' in subObj) ? obj.PermissionsEdit === subObj.Edit : true) && (('Create' in subObj) ? obj.PermissionsCreate === subObj.Create : true) && (('Delete' in subObj) ? obj.PermissionsDelete === subObj.Delete : true) && (('ViewAll' in subObj) ? obj.PermissionsViewAllRecords === subObj.ViewAll : true)  && (('ModifyAll' in subObj) ? obj.PermissionsModifyAllRecords === subObj.ModifyAll : true));          
      //     if (index !== -1) {            
      //       readEditObjsCombined.splice(i, 1);
      //       i--;
      //     }
      //   }
      // }
      
      console.log('CSK:Final Save:',JSON.stringify(this.readEditObjsCombined));
      
      if (this.readEditObjsCombined.length > 0) {
        updatePermission({ objToUpdateList: JSON.stringify(this.readEditObjsCombined) , fieldPage: this.fieldPage })
          .then(result => {
            this.getPsDetails();
          })
          .catch(error => {
            this.dispatchToastMessage('Error: Save:',error.body.message,'error');
          });
      } else {
        this.dispatchToastMessage('Info','There are no changes. Permission are same as earlier','warning');
      }
    } catch (error) {
      this.dispatchToastMessage('Error:Process Save:',error.message,'error');
    }
  }

  getPsDetails() {
    this.spinner = true;
    this.fieldNameValueOnUI = this.fieldNameValue;    
    this.showObjData = !this.fieldPage;
    this.clonePsDetails = null;
    this.clonePsgDetails = null;
    this.cloneProfileDetails = null;
    this.updatePermissionsCreatePS = [];
    this.updatePermissionsDeletePS = [];
    this.updatePermissionsEditPS = [];
    this.updatePermissionsMdfyAllPS = [];
    this.updatePermissionsReadPS = [];
    this.updatePermissionsViewAllPS = [];
    this.readEditObjsCombined = [];
    getPermissionDetails({ permissionType: this.permissionValue, objectName: this.objectNamevalue, userOrgLevel: this.orgOrUserLevelValue, userId: this.userId, fieldName: this.fieldNameValue, fieldOrObj : this.fieldPage })
      .then(result => {
        if (result) {
          try {
            console.log('CSK Result Get:',JSON.stringify(result));
            
            //Permission Set
            if (result.psUserAssignedTo) {
              this.permissionSetDetails = result.psUserAssignedTo;
              this.clonePsDetails = this.permissionSetDetails.map(item => {
                return this.fieldPage ? { ...item, ...{ 'uniqueKeyRead': item.Id + 'Read', 'uniqueKeyEdit': item.Id + 'Edit' } } : { ...item, ...{ 'uniqueKeyRead': item.Id + 'Read', 'uniqueKeyEdit': item.Id + 'Edit', 'uniqueKeyCreate': item.Id + 'Create','uniqueKeyDelete': item.Id + 'Delete','uniqueKeyViewAll': item.Id + 'ViewAll','uniqueKeyModifyAll': item.Id + 'ModifyAll'} };
              });
            }        

            //Profile
            if (result.profileUserAssignedTo) {
              this.profileDetails = result.profileUserAssignedTo;
              
              this.cloneProfileDetails = this.profileDetails.map(item => {
                return this.fieldPage ? { ...item, ...{ 'uniqueKeyRead': item.Id + 'Read', 'uniqueKeyEdit': item.Id + 'Edit' } } : { ...item, ...{ 'uniqueKeyRead': item.Id + 'Read', 'uniqueKeyEdit': item.Id + 'Edit', 'uniqueKeyCreate': item.Id + 'Create','uniqueKeyDelete': item.Id + 'Delete','uniqueKeyViewAll': item.Id + 'ViewAll','uniqueKeyModifyAll': item.Id + 'ModifyAll'} };
              });
            }          

            //Permission Set Group
            if (result.psgDetails) {
              this.permissionSetGroupDetails = result.psgDetails;
              this.clonePsgDetails = this.permissionSetGroupDetails.map(item => {
                let fieldPermissionsList = item.FieldPermissionsList.map(permission => {
                  return this.fieldPage ? {
                    ...permission,
                    uniqueKeyRead: permission.Id + "Read",
                    uniqueKeyEdit: permission.Id + "Edit"
                  } : { ...permission, ...{ 'uniqueKeyRead': permission.Id + 'Read', 'uniqueKeyEdit': permission.Id + 'Edit', 'uniqueKeyCreate': permission.Id + 'Create','uniqueKeyDelete': permission.Id + 'Delete','uniqueKeyViewAll': permission.Id + 'ViewAll','uniqueKeyModifyAll': permission.Id + 'ModifyAll'} };
                });

                return {
                  ...item,
                  FieldPermissionsList: fieldPermissionsList
                };
              });
            }
          } catch (error) {
            this.dispatchToastMessage('Error::Perp Get Data::',error.message,'error');            
          }
        }
        this.spinner = false;
      })
      .catch(error => {
        this.spinner = false;
        this.dispatchToastMessage('Error::Get Data:',error.body.message,'error');
      });
  }

  dispatchToastMessage(title,message,variant){
    this.dispatchEvent(new ShowToastEvent({
      title,
      message,
      variant
    }));
  }
}