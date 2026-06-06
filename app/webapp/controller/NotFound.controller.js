sap.ui.define(["sap/ui/core/mvc/Controller","sap/ui/core/routing/History"],
function(Controller,History){
    "use strict";
    return Controller.extend("com.uit.myapp.controller.NotFound",{
        onInit:function(){ this._oRouter=this.getOwnerComponent().getRouter(); },
        onNavBack:function(){
            var sPrev=History.getInstance().getPreviousHash();
            if(sPrev!==undefined){ window.history.go(-1); }
            else{ this._oRouter.navTo("home",{},true); }
        },
        onNavToHome:function(){ this._oRouter.navTo("home",{},true); }
    });
});
