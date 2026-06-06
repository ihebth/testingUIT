/**
 * Home.controller.js — Module 4
 * ================================
 * Page d'accueil.
 * Démontre : navTo() sans paramètre et navTo() avec paramètre.
 */
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("com.uit.myapp.controller.Home", {

        onInit: function () {
            // Accès au router via le Component propriétaire
            this._oRouter = this.getOwnerComponent().getRouter();
        },

        // ─────────────────────────────────────────────────────
        // navTo() SANS paramètre — navigation simple
        // ─────────────────────────────────────────────────────

        /**
         * onNavToProductList — Navigate vers la liste des produits
         * Route "productList" → pattern "products" → URL: #/products
         */
        onNavToProductList: function () {
            this._oRouter.navTo("productList");
            // navTo(routeName, parameters, replace)
            // • routeName  : nom de la route dans manifest.json
            // • parameters : objet { param: valeur } (optionnel ici)
            // • replace    : true = remplace l'entrée dans l'historique
        },   onNavToCategoryList: function () {
            this._oRouter.navTo("categoryList");
            // navTo(routeName, parameters, replace)
            // • routeName  : nom de la route dans manifest.json
            // • parameters : objet { param: valeur } (optionnel ici)
            // • replace    : true = remplace l'entrée dans l'historique
        },

        // ─────────────────────────────────────────────────────
        // navTo() AVEC paramètre — navigation vers un détail
        // ─────────────────────────────────────────────────────

        /**
         * onNavToFeatured — Navigate directement vers le produit p001
         * Route "productDetail" → pattern "products/{productId}"
         * → URL: #/products/p001
         */
        onNavToFeatured: function () {
            this._oRouter.navTo("productDetail", {
                productId: "p001"   // ← paramètre correspondant à {productId}
            });
        },

        onNavToAbout: function () {
            this._oRouter.navTo("about");
        },

        /**
         * onNavToNotFound — Simule une URL invalide
         * Le Router redirige vers la route "notFound" (pattern ":all*:")
         */
        onNavToNotFound: function () {
            // Navigation vers une URL qui ne correspond à aucune route
            this._oRouter.navTo("notFound");
        }

    });
});
