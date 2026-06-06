sap.ui.define(function () {
	"use strict";

	return {
		name: "QUnit test suite for the UI5 Application: com.uit.myapp",
		defaults: {
			page: "ui5://test-resources/com/uit/myapp/Test.qunit.html?testsuite={suite}&test={name}",
			qunit: {
				version: 2
			},
			sinon: {
				version: 1
			},
			ui5: {
				language: "EN",
				theme: "sap_horizon"
			},
			coverage: {
				only: "com/uit/myapp/",
				never: "test-resources/com/uit/myapp/"
			},
			loader: {
				paths: {
					"com/uit/myapp": "../"
				}
			}
		},
		tests: {
			"unit/unitTests": {
				title: "Unit tests for com.uit.myapp"
			},
			"integration/opaTests": {
				title: "Integration tests for com.uit.myapp"
			}
		}
	};
});
