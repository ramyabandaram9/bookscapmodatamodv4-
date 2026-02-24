sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'bookscapmv4listrep',
            componentId: 'BooksSetObjectPage',
            contextPath: '/BooksSet'
        },
        CustomPageDefinitions
    );
});