'use strict';

class Model{

    constructor() {
        // EUR TO x Exchange RATES
        this.rates = {
            "EUR" : 1,
            "USD" : 1.2136,
            "JPY" : 127.05,
            "BGN" : 1.9558,
            "CZK" : 26.020,
            "DKK" : 7.4370,
            "GBP" : 0.88383,
            "HUF" : 358.39,
            "PLN" : 4.5304,
            "RON" : 4.8750,
            "SEK" : 10.1110,
            "CHF" : 1.0798,
            "ISK" : 156.10,
            "NOK" : 10.3430,
            "HRK" : 7.5658,
            "RUB" : 91.8979,
            "TRY" : 8.8772,
            "AUD" : 1.5819,
            "BRL" : 6.6568,
            "CAD" : 1.5520,
            "CNY" : 7.8047,
            "HKD" : 9.4093,
            "IDR" : 16994.16,
            "ILS" : 3.9814,
            "INR" : 88.4320,
            "KRW" : 1354.98,
            "MXN" : 24.5417,
            "MYR" : 4.9060,
            "NZD" : 1.6863,
            "PHP" : 58.333,
            "SGD" : 1.6121,
            "THB" : 36.287,
            "ZAR" : 18.3058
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

    /*
        Return all currency short codes, to avoid defining in more than one location
        With help from https://stackoverflow.com/a/34913701
     */
    getCurrencyShortCodes() {
        let shortCodes = [];
        for (const [key, value] of Object.entries(this.rates)) {
            shortCodes.push(key);
        }
        return shortCodes;
    }
}