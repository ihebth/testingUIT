/**
 * Component.js — Module 4 : Navigation & Routage
 * ================================================
 * NOUVEAUTÉ PAR RAPPORT AUX MODULES PRÉCÉDENTS :
 * Le Router est initialisé ici avec this.getRouter().initialize()
 * C'est OBLIGATOIRE pour que le routing fonctionne.
 */
sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device"
], function (UIComponent, JSONModel, Device) {
    "use strict";

    return UIComponent.extend("com.uit.myapp.Component", {

        metadata: { manifest: "json" },

        init: function () {
            // 1. Appel OBLIGATOIRE du parent
            UIComponent.prototype.init.apply(this, arguments);

            // 2. Données globales de l'application
            this._initModels();

            // 3. ROUTER — OBLIGATOIRE — doit être le dernier appel
             this.getRouter().initialize();
        },

        /**
         * _initModels — Initialise les modèles globaux de l'application
         * Ces modèles sont disponibles dans TOUTES les vues via getOwnerComponent().getModel()
         */
        _initModels: function () {
            // Données produits — partagées entre ProductList et ProductDetail
            var oProductsModel = new JSONModel({
                products: [
                    {
                        id: "p001",
                        name: "Laptop Pro 15 Ultra",
                        category: "informatique",
                        categoryLabel: "Informatique",
                        price: 1499.99,
                        stock: 23,
                        status: "A",
                        rating: 4.5,
                        ref: "LP-15U-2024",
                        description: "Processeur Intel Core i9, 32 Go RAM DDR5, SSD NVMe 1 To. Idéal pour le développement et la création de contenu.",
                        specs: [
                            { label: "Processeur", value: "Intel Core i9-13900H" },
                            { label: "RAM",         value: "32 Go DDR5" },
                            { label: "Stockage",    value: "SSD 1 To NVMe" },
                            { label: "Écran",       value: "15,6\" OLED 4K" }
                        ]
                    },
                    {
                        id: "p002",
                        name: "Wireless Mouse Pro",
                        category: "accessoires",
                        categoryLabel: "Accessoires",
                        price: 59.99,
                        stock: 120,
                        status: "A",
                        rating: 4.0,
                        ref: "WM-PRO-01",
                        description: "Souris ergonomique Bluetooth 5.0, autonomie 12 mois, compatible tous OS.",
                        specs: [
                            { label: "Connectivité", value: "Bluetooth 5.0 + USB-A" },
                            { label: "Autonomie",    value: "12 mois" },
                            { label: "DPI",          value: "400-4000 DPI" }
                        ]
                    },
                    {
                        id: "p003",
                        name: "Mechanical Keyboard TKL",
                        category: "accessoires",
                        categoryLabel: "Accessoires",
                        price: 149.90,
                        stock: 8,
                        status: "L",
                        rating: 4.8,
                        ref: "KB-TKL-RED",
                        description: "Clavier mécanique 80% avec switchs Cherry MX Red, rétroéclairage RGB.",
                        specs: [
                            { label: "Switch",       value: "Cherry MX Red" },
                            { label: "Format",       value: "TKL 80%" },
                            { label: "Rétroéclairage", value: "RGB 16M couleurs" }
                        ]
                    },
                    {
                        id: "p004",
                        name: "4K Monitor 27\" IPS",
                        category: "ecrans",
                        categoryLabel: "Écrans",
                        price: 649.00,
                        stock: 15,
                        status: "A",
                        rating: 4.3,
                        ref: "MON-27-4K",
                        description: "Moniteur IPS 4K 144Hz USB-C 65W, compatible DisplayHDR 600.",
                        specs: [
                            { label: "Résolution",  value: "3840 × 2160 (4K)" },
                            { label: "Taux",        value: "144 Hz" },
                            { label: "Dalle",       value: "IPS" },
                            { label: "HDR",         value: "DisplayHDR 600" }
                        ]
                    },
                    {
                        id: "p005",
                        name: "USB-C Hub 9-en-1",
                        category: "accessoires",
                        categoryLabel: "Accessoires",
                        price: 79.90,
                        stock: 0,
                        status: "O",
                        rating: 3.8,
                        ref: "HUB-9C-PRO",
                        description: "Hub USB-C avec HDMI 4K, 3× USB-A 3.0, SD/MicroSD, Ethernet, PD 100W.",
                        specs: [
                            { label: "Ports",      value: "9 ports" },
                            { label: "HDMI",       value: "4K @ 60Hz" },
                            { label: "PD",         value: "100W Pass-through" }
                        ]
                    },
                    {
                        id: "p006",
                        name: "Webcam HD 4K",
                        category: "peripheriques",
                        categoryLabel: "Périphériques",
                        price: 129.00,
                        stock: 34,
                        status: "A",
                        rating: 4.2,
                        ref: "CAM-4K-AF",
                        description: "Webcam 4K avec autofocus IA, micro stéréo antibruit, compatibilité Teams/Zoom.",
                        specs: [
                            { label: "Résolution", value: "4K @ 30fps / 1080p @ 60fps" },
                            { label: "Autofocus",  value: "IA — détection de visage" },
                            { label: "Micro",      value: "Stéréo antibruit" }
                        ]
                    }
                ],
                categories: [
                    { id: "informatique",  label: "Informatique",  icon: "sap-icon://laptop" },
                    { id: "accessoires",   label: "Accessoires",   icon: "sap-icon://keyboard-and-mouse" },
                    { id: "ecrans",        label: "Écrans",        icon: "sap-icon://screen-split-two" },
                    { id: "peripheriques", label: "Périphériques", icon: "sap-icon://it-system" }
                ]
            });
            this.setModel(oProductsModel, "products");

            // Modèle device pour le responsive
            var oDeviceModel = new JSONModel(Device);
            oDeviceModel.setDefaultBindingMode("OneWay");
            this.setModel(oDeviceModel, "device");
        },

        /**
         * getContentDensityClass — Compact (desktop) vs Cozy (mobile)
         * Appelé depuis App.controller.js onInit
         */
        getContentDensityClass: function () {
            if (!this._sDensityClass) {
                this._sDensityClass = Device.support.touch
                    ? "sapUiSizeCozy"
                    : "sapUiSizeCompact";
            }
            return this._sDensityClass;
        }
    });
});
