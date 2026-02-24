sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"bookscapmv4listrep/test/integration/pages/BooksSetList",
	"bookscapmv4listrep/test/integration/pages/BooksSetObjectPage",
	"bookscapmv4listrep/test/integration/pages/ChaptersObjectPage"
], function (JourneyRunner, BooksSetList, BooksSetObjectPage, ChaptersObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('bookscapmv4listrep') + '/test/flpSandbox.html#bookscapmv4listrep-tile',
        pages: {
			onTheBooksSetList: BooksSetList,
			onTheBooksSetObjectPage: BooksSetObjectPage,
			onTheChaptersObjectPage: ChaptersObjectPage
        },
        async: true
    });

    return runner;
});

