/**
 * Copyright © Magento, Inc. All rights reserved.
 * See COPYING.txt for license details.
 */

define([
    'jquery',
    'Magento_Customer/js/model/authentication-popup',
    'Magento_Customer/js/customer-data'
], function ($, authenticationPopup, customerData) {
    'use strict';

    return function (config, element) {
        $(element).on('click', function (event) {
            var customer = customerData.get('customer');

            event.preventDefault();

            if (!customer().firstname) {
                authenticationPopup.showModal();

                return false;
            }
            $(element).attr('disabled', true);
        });

    };
});
