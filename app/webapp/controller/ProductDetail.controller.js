/**
 * ProductDetail.controller.js — Module 4
 * =========================================
 * Démontre :
 *  • attachPatternMatched() — réagir aux paramètres de route
 *  • bindElement() — lier la vue à un objet du modèle
 *  • History.getInstance() — retour avec historique
 *  • Navigation Précédent / Suivant entre les produits
 *  • Partage de lien (copie de l'URL dans le presse-papier)
 */
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/m/MessageToast"
], function (Controller, History, MessageToast) {
    "use strict";

    return Controller.extend("com.uit.myapp.controller.ProductDetail", {

        // ─────────────────────────────────────────────────────
        // LIFECYCLE
        // ─────────────────────────────────────────────────────

        onInit: function () {
            this._oRouter = this.getOwnerComponent().getRouter();

            // S'abonner à la route "productDetail"
            // → _onProductMatched() sera appelé à CHAQUE navigation vers cette route
            this._oRouter
                .getRoute("productDetail")
                .attachPatternMatched(this._onProductMatched, this);
            // ↑ Attention : ne pas utiliser this._oRouter.attachRouteMatched()
            //   car cela écouterait TOUTES les routes. attachPatternMatched()
            //   n'écoute que la route spécifiée.
        },

        onExit: function () {
            // Bonne pratique : détacher les listeners à la destruction
            // (évite les fuites mémoire)
            this._oRouter
                .getRoute("productDetail")
                .detachPatternMatched(this._onProductMatched, this);
        },

        // ─────────────────────────────────────────────────────
        // HANDLER DE ROUTE — appelé à chaque activation de la route
        // ─────────────────────────────────────────────────────

        /**
         * _onProductMatched — Reçoit les paramètres de l'URL
         * Appelé automatiquement quand l'URL correspond à "products/{productId}"
         * Ex : URL #/products/p001 → arguments.productId = "p001"
         */
        _onProductMatched: function (oEvent) {
            // Récupérer le paramètre depuis l'URL
            var sProductId = decodeURIComponent(
                oEvent.getParameter("arguments").productId
            );
            // decodeURIComponent() inverse l'encodage fait dans navTo()

            // Trouver l'index du produit dans le tableau
            var oProductsModel = this.getOwnerComponent().getModel("products");
            var aProducts      = oProductsModel.getProperty("/products");
            var iIndex         = aProducts.findIndex(function (p) {
                return p.id === sProductId;
            });

            if (iIndex === -1) {
                // Produit non trouvé → rediriger vers NotFound
                this._oRouter.navTo("notFound", {}, true);
                return;
            }

            // Stocker l'index pour la navigation Précédent/Suivant
            this._iCurrentIndex = iIndex;
            this._aProducts     = aProducts;

            // Lier la vue entière à l'objet produit correspondant
            // bindElement() définit le contexte de binding de la vue
            this.getView().bindElement({
                path:  "/products/" + iIndex,
                model: "products"
            });
            // Après bindElement, tous les bindings {products>name} de la vue
            // lisent depuis /products/[iIndex]/name

            // Mettre à jour l'état des boutons Précédent/Suivant
            this._updateNavButtons(iIndex, aProducts.length);
        },

        /**
         * _updateNavButtons — Active/désactive les boutons de navigation
         */
        _updateNavButtons: function (iIndex, iTotal) {
            var oBtnPrev = this.byId("btnPrevProduct");
            var oBtnNext = this.byId("btnNextProduct");
            if (oBtnPrev) oBtnPrev.setEnabled(iIndex > 0);
            if (oBtnNext) oBtnNext.setEnabled(iIndex < iTotal - 1);
        },

        // ─────────────────────────────────────────────────────
        // NAVIGATION
        // ─────────────────────────────────────────────────────

        /**
         * onNavBack — Pattern standard Fiori
         */
        onNavBack: function () {
            var sPrevHash = History.getInstance().getPreviousHash();
            if (sPrevHash !== undefined) {
                window.history.go(-1);
            } else {
                this._oRouter.navTo("productList", {}, true);
            }
        },

        onNavToList: function () {
            this._oRouter.navTo("productList");
        },

        /**
         * onNavToPrevProduct — Produit précédent dans le tableau
         */
        onNavToPrevProduct: function () {
            if (this._iCurrentIndex > 0) {
                var sPrevId = this._aProducts[this._iCurrentIndex - 1].id;
                this._oRouter.navTo("productDetail", {
                    productId: encodeURIComponent(sPrevId)
                });
            }
        },

        /**
         * onNavToNextProduct — Produit suivant dans le tableau
         */
        onNavToNextProduct: function () {
            if (this._iCurrentIndex < this._aProducts.length - 1) {
                var sNextId = this._aProducts[this._iCurrentIndex + 1].id;
                this._oRouter.navTo("productDetail", {
                    productId: encodeURIComponent(sNextId)
                });
            }
        },

        /**
         * onShare — Copie l'URL actuelle dans le presse-papier
         */
        onShare: function () {
            var sUrl = window.location.href;
            if (navigator.clipboard) {
                navigator.clipboard.writeText(sUrl).then(function () {
                    MessageToast.show("URL copiée : " + sUrl);
                });
            } else {
                MessageToast.show("URL : " + sUrl);
            }
        }

    });
});
