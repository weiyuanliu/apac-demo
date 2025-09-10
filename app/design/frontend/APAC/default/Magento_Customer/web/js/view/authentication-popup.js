/**
 * GROHE认证弹窗扩展 - 添加Tab切换功能
 */
define([
    'jquery',
    'ko',
    'Magento_Ui/js/form/form',
    'Magento_Customer/js/action/login',
    'Magento_Customer/js/customer-data',
    'Magento_Customer/js/model/authentication-popup',
    'mage/translate',
    'mage/url',
    'Magento_Ui/js/modal/alert',
    'mage/validation'
], function ($, ko, Component, loginAction, customerData, authenticationPopup, $t, url, alert) {
    'use strict';

    return Component.extend({
        registerUrl: window.authenticationPopup.customerRegisterUrl,
        forgotPasswordUrl: window.authenticationPopup.customerForgotPasswordUrl,
        autocomplete: window.authenticationPopup.autocomplete,
        modalWindow: null,
        isLoading: ko.observable(false),
        activeTab: ko.observable('login'), // 默认激活登录tab

        defaults: {
            template: 'Magento_Customer/authentication-popup'
        },

        /**
         * 初始化
         */
        initialize: function () {
            var self = this;

            this._super();
            url.setBaseUrl(window.authenticationPopup.baseUrl);
            loginAction.registerLoginCallback(function () {
                self.isLoading(false);
            });
        },

        /** 初始化弹窗 */
        setModalElement: function (element) {
            if (authenticationPopup.modalWindow == null) {
                authenticationPopup.createPopUp(element);
            }
        },

        /** 当前客户是否启用登录表单 */
        isActive: function () {
            var customer = customerData.get('customer');
            return customer() == false; //eslint-disable-line eqeqeq
        },

        /** 显示登录弹窗 */
        showModal: function () {
            if (this.modalWindow) {
                this.activeTab('login'); // 切换到登录tab
                $(this.modalWindow).modal('openModal');
            } else {
                alert({
                    content: $t('Guest checkout is disabled.')
                });
            }
        },

        /**
         * 切换Tab
         * @param {String} tab - tab标识符
         */
        switchTab: function(tab) {
            this.activeTab(tab);
            return true;
        },

        /**
         * 跳转到注册页面
         */
        goToRegisterPage: function() {
            // 添加注册表单验证
            var registerForm = $('#register-form');
            
            if (registerForm.validation() && registerForm.validation('isValid')) {
                window.location.href = this.registerUrl;
            }
        },

        /**
         * 登录操作
         * @return {Boolean}
         */
        login: function (formUiElement, event) {
            var loginData = {},
                formElement = $(event.currentTarget),
                formDataArray = formElement.serializeArray();

            event.stopPropagation();
            formDataArray.forEach(function (entry) {
                loginData[entry.name] = entry.value;
            });
            loginData['customerLoginUrl'] = window.authenticationPopup.customerLoginUrl;
            if (formElement.validation() &&
                formElement.validation('isValid')
            ) {
                this.isLoading(true);
                loginAction(loginData);
            }

            return false;
        }
    });
});