'use strict';

class View {
    constructor() {
        this.amountFromInput = document.getElementById('amountFromInput');
        this.currencyFromInput = document.getElementById('currencyFromInput');
        this.amountToInput = document.getElementById('amountToInput');
        this.currencyToInput = document.getElementById('currencyToInput');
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

    setupCurrencyChange(handlerFrom, handlerTo) {
        this.currencyFromInput.addEventListener("change", handlerFrom);
        this.currencyToInput.addEventListener("change", handlerTo);
    }

    setupCurrency(values) {
        this.currencyFromInput.value = values.currencyFrom;
        this.currencyToInput.value = values.currencyTo;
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
            "currencyTo" : this.currencyToInput.value
        };
    }
}