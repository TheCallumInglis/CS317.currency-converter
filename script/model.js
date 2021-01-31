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

    // Convert from given to target currency
    convert(values){
        let amountFromEUR = values.amountFrom / this.rates[values.currencyFrom]; // Convert to Euro
        return Math.round(amountFromEUR * this.rates[values.currencyTo]); // Convert from Euro to target currency
    }

    initCurrency() {
        if (localStorage.getItem("currencyFrom") === null) {
            localStorage.setItem("currencyFrom", "GBP");
        }

        if (localStorage.getItem("currencyTo") === null) {
            localStorage.setItem("currencyTo", "EUR");
        }
    }

    saveCurrency(key, value) {
        localStorage.setItem(key, value);
    }

    getCurrency() {
        return {
            "currencyFrom" : localStorage.getItem("currencyFrom"),
            "currencyTo" : localStorage.getItem("currencyTo")
        };
    }

    clearSavedCurrency() {
        localStorage.removeItem("currencyFrom");
        localStorage.removeItem("currencyTo");
    }
}