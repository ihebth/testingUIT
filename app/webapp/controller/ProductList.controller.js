/**
 * ProductList.controller.js — Module 4
 * =======================================
 * Démontre :
 *  • navTo("productDetail", { productId: id }) — navigation avec paramètre
 *  • onNavBack() — retour avec History
 *  • Filtrage de Table (rappel Module 3)
 *  • Accès au modèle du Component (products)
 */
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageToast"
], function (Controller, History, Filter, FilterOperator, MessageToast) {
    "use strict";

    return Controller.extend("com.uit.myapp.controller.ProductList", {

        onInit: function () {
            this._oRouter = this.getOwnerComponent().getRouter();

            // Initialiser le modèle local (état de la page)
            var sap = window.sap;
            var JSONModel = sap.ui.require("sap/ui/model/json/JSONModel");
            if (JSONModel) {
                var oViewModel = new JSONModel({ filterKey: "all" });
                this.getView().setModel(oViewModel);
            }
        },

        // ─────────────────────────────────────────────────────
        // NAVIGATION VERS LE DÉTAIL avec paramètre
        // ─────────────────────────────────────────────────────

        /**
         * onProductPress — Clic sur une ligne de la Table
         * → Récupère l'id du produit depuis le BindingContext
         * → navTo("productDetail", { productId: id })
         */
        onProductPress: function (oEvent) {
            var oItem       = oEvent.getSource();
            var oContext    = oItem.getBindingContext("products");
            var sProductId  = oContext.getProperty("id");

            // Navigation avec paramètre
            // → URL: #/products/p001
            this._oRouter.navTo("productDetail", {
                productId: encodeURIComponent(sProductId)
                // encodeURIComponent() gère les caractères spéciaux dans l'URL
            });
        },

        /**
         * onProductSelect — Sélection via SingleSelectMaster
         * Même logique que onProductPress
         */
        onProductSelect: function (oEvent) {
            var oSelectedItem = oEvent.getParameter("listItem");
            var sProductId    = oSelectedItem
                .getBindingContext("products")
                .getProperty("id");

            this._oRouter.navTo("productDetail", {
                productId: encodeURIComponent(sProductId)
            });
        },

        // ─────────────────────────────────────────────────────
        // RETOUR ARRIÈRE avec History
        // ─────────────────────────────────────────────────────

        /**
         * onNavBack — Bouton retour de la Page (showNavButton)
         * Pattern standard Fiori :
         *   - Si l'historique existe → window.history.go(-1)
         *   - Sinon (accès direct par URL) → navTo("home")
         */
        onNavBack: function () {
            var oHistory    = History.getInstance();
            var sPrevHash   = oHistory.getPreviousHash();

            if (sPrevHash !== undefined) {
                // Il y a une page précédente → retour navigateur
                window.history.go(-1);
            } else {
                // Accès direct par URL → rediriger vers l'accueil
                this._oRouter.navTo("home", {}, true);
                // true = replace dans l'historique (pas de boucle)
            }
        },

        // ─────────────────────────────────────────────────────
        // FILTRAGE (rappel Module 3)
        // ─────────────────────────────────────────────────────

        onSearch: function (oEvent) {
            var sQuery   = oEvent.getParameter("query")
                        || oEvent.getParameter("newValue") || "";
            var oTable   = this.byId("productsTable");
            var oBinding = oTable.getBinding("items");

            var aFilters = sQuery.trim() ? [
                new Filter({
                    filters: [
                        new Filter("name",          FilterOperator.Contains, sQuery),
                        new Filter("categoryLabel", FilterOperator.Contains, sQuery),
                        new Filter("ref",           FilterOperator.Contains, sQuery)
                    ],
                    and: false
                })
            ] : [];

            oBinding.filter(aFilters);
        },

        onFilterChange: function (oEvent) {
            var sKey     = oEvent.getParameter("item").getKey();
            var oTable   = this.byId("productsTable");
            var oBinding = oTable.getBinding("items");

            var aFilters = sKey !== "all"
                ? [new Filter("status", FilterOperator.EQ, sKey)]
                : [];

            oBinding.filter(aFilters);
        }

    });
});
