declare module "@salesforce/apex/UserFieldPermissionsAnalyzerController.returnObjectNameFromRecId" {
  export default function returnObjectNameFromRecId(param: {recId: any}): Promise<any>;
}
declare module "@salesforce/apex/UserFieldPermissionsAnalyzerController.getPermissionDetails" {
  export default function getPermissionDetails(param: {permissionType: any, objectName: any, userOrgLevel: any, userId: any, fieldName: any, fieldOrObj: any}): Promise<any>;
}
declare module "@salesforce/apex/UserFieldPermissionsAnalyzerController.updatePermission" {
  export default function updatePermission(param: {objToUpdateList: any, fieldPage: any}): Promise<any>;
}
