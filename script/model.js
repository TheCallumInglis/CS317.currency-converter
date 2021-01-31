'use strict';

class Model{

    constructor() {
        // EUR TO x Exchange RATES
        this.rates = {
            "EUR" : 1,
            "GBP" : 0.88383,
            "PLN" : 4.5304
        };
    }

    // Convert from given to target currency, applying bank fee where appropriate
    convert(values){
        let amountFromEUR = values.amountFrom / this.rates[values.currencyFrom]; // Convert to Euro
        let conversion = amountFromEUR * this.rates[values.currencyTo]; // Convert from Euro to target currency
        return Math.round(values.bankFee * conversion); // Apply bank fee
    }

    initCurrency() {
        if (localStorage.getItem("currencyFrom") === null) {
            localStorage.setItem("currencyFrom", "GBP");
        }

        if (localStorage.getItem("currencyTo") === null) {
            localStorage.setItem("currencyTo", "EUR");
        }

        if (localStorage.getItem("bankFee") === null) {
            localStorage.setItem("bankFee", "1");
        }
    }

    saveField(key, value) {
        localStorage.setItem(key, value);
    }

    getSavedFields() {
        return {
            "currencyFrom" : localStorage.getItem("currencyFrom"),
            "currencyTo" : localStorage.getItem("currencyTo"),
            "bankFee" : localStorage.getItem("bankFee")
        };
    }

    /*
        N.B. could use localstorage.clear() here instead of explicitly listing all keys
     */
    clearSavedCurrency() {
        localStorage.removeItem("currencyFrom");
        localStorage.removeItem("currencyTo");
        localStorage.removeItem("bankFee");
    }
}