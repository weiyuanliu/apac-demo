/**
 * GROHE登录弹窗功能
 */
define([
    'jquery',
    'Magento_Customer/js/model/authentication-popup'
], function ($, authenticationPopup) {
    'use strict';

    return function (config, element) {
        $(element).on('click', function (event) {
            event.preventDefault();
            authenticationPopup.showModal();
            return false;
        });
    };
});