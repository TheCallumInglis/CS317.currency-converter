'use strict';

class View {
    constructor() {
        this.amountFromInput = document.getElementById('amountFromInput');
        this.currencyFromInput = document.getElementById('currencyFromInput');
        this.amountToInput = document.getElementById('amountToInput');
        this.currencyToInput = document.getElementById('currencyToInput');
        this.bankFeeInput = document.getElementById('bankFeeInput');
    }

    // For each currency, add as option in the select menus, sorted alphabetically
    setupCurrencyOptions(shortCodes) {
        shortCodes.sort().forEach(code => {

            let option = document.createElement("option");
            option.text = code;
            option.value = code;
            this.currencyFromInput.add(option);

            let option1 = document.createElement("option");
            option1.text = code;
            option1.value = code;
            this.currencyToInput.add(option1);
        });
    }

    setupClearBtn(handler) {
        document.getElementById("clearBtn").addEventListener("click", handler);
    }

    setupCalcBtn(handler) {
        document.getElementById("calcBtn").addEventListener("click", handler);
    }

    setupKeypressBtn() {
        const inputBtns = document.querySelectorAll('button[id^=inputBtn]');
        inputBtns.forEach(btn => {
            btn.addEventListener('click', event => {
                this.keypress(event.target.value);
            });
        });
    }

    // @TODO Reduce overhead by using input name as saved field?
    setupCurrencyChange(handlerFrom, handlerTo, handlerFee) {
        this.currencyFromInput.addEventListener("change", handlerFrom);
        this.currencyToInput.addEventListener("change", handlerTo);
        this.bankFeeInput.addEventListener("change", handlerFee);
    }

    setupSavedFields(values) {
        this.currencyFromInput.value = values.currencyFrom;
        this.currencyToInput.value = values.currencyTo;
        this.bankFeeInput.value = values.bankFee;
    }

    showConversion(conversion) {
        this.amountToInput.value = conversion;
    }

    keypress(keypress) {
        this.amountFromInput.value += keypress;
    }

    clear() {
        this.amountFromInput.value = "";
        this.currencyFromInput.value = "GBP";
        this.amountToInput.value = "";
        this.currencyToInput.value = "EUR";
    }

    getValues() {
        return {
            "amountFrom" : this.amountFromInput.value,
            "currencyFrom" : this.currencyFromInput.value,
            "amountTo" : this.amountToInput.value,
            "currencyTo" : this.currencyToInput.value,
            "bankFee" : this.bankFeeInput.value
        };
    }
}