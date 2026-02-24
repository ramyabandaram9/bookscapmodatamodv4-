sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheBooksSetList.iSeeThisPage();
            Then.onTheBooksSetList.onFilterBar().iCheckFilterField("title");
            Then.onTheBooksSetList.onFilterBar().iCheckFilterField("author");
            Then.onTheBooksSetList.onFilterBar().iCheckFilterField("price");
            Then.onTheBooksSetList.onFilterBar().iCheckFilterField("publishedDate");
            Then.onTheBooksSetList.onFilterBar().iCheckFilterField("gender");
            Then.onTheBooksSetList.onFilterBar().iCheckFilterField("ageGroup");
            Then.onTheBooksSetList.onTable().iCheckColumns(6, {"title":{"header":"Title"},"author":{"header":"Author"},"price":{"header":"Price"},"publishedDate":{"header":"Published Date"},"gender":{"header":"Gender"},"ageGroup":{"header":"Age Group"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheBooksSetList.onFilterBar().iExecuteSearch();
            
            Then.onTheBooksSetList.onTable().iCheckRows();

            When.onTheBooksSetList.onTable().iPressRow(0);
            Then.onTheBooksSetObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});