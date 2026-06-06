/**
 * App.controller.js — Module 4
 * ==============================
 * Contrôleur de la vue racine (App.view.xml).
 * Rôle : appliquer le Content Density uniquement.
 * Le routing est géré par les contrôleurs des pages individuelles.
 */
sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("com.uit.myapp.controller.App", {

        onInit: function () {
            // Appliquer la Content Density (Compact/Cozy) à la vue racine
            // Elle se propage à toutes les pages enfants automatiquement
            this.getView().addStyleClass(
                this.getOwnerComponent().getContentDensityClass()
            );
        }

    });
});
