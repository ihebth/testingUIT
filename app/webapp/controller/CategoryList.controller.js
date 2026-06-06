sap.ui.define(["sap/ui/core/mvc/Controller","sap/ui/core/routing/History"],
function(Controller, History) {
    return Controller.extend("com.uit.myapp.controller.CategoryList", {
        onInit: function() {
            this._oRouter = this.getOwnerComponent().getRouter();
        },
        onCategoryPress: function(oEvent) {
            var sCatId = oEvent.getSource()
                .getBindingContext('products').getProperty('id');
            MessageToast.show('Catégorie : ' + sCatId);
            // → Plus tard : navTo('categoryDetail', { categoryId: sCatId })
        },
        onNavBack: function() {
            var sPrev = History.getInstance().getPreviousHash();
            if(sPrev !== undefined) { window.history.go(-1); }
            else { this._oRouter.navTo('home', {}, true); }
        }
    });
});

