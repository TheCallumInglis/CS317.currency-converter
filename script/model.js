'use strict';

const ECB_RATES = "https://devweb2020.cis.strath.ac.uk/~aes02112/ecbxml.php";

class Model{

    constructor() {
        this.rates = new Rates(); // EUR TO x Exchange RATES
    }

    // Convert from given to target currency, applying bank fee where appropriate
    convert(values){
        // Ensure currencies are valid & we have conversion data
        let currencyFromRate = this.rates.getRate(values.currencyFrom);
        let currencyToRate = this.rates.getRate(values.currencyTo);

        // @TODO Error Handling of 0 value
        if (!currencyFromRate || !currencyToRate) { return false; }

        let amountFromEUR = values.amountFrom / currencyFromRate; // Convert to Euro
        let conversion = amountFromEUR * currencyToRate; // Convert from Euro to target currency

        return ((values.bankFee / 100) + 1) * conversion; // Apply bank fee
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

    // N.B. could use localstorage.clear() here instead of explicitly listing all keys
    clearSavedCurrency() {
        localStorage.removeItem("currencyFrom");
        localStorage.removeItem("currencyTo");
        localStorage.removeItem("bankFee");
    }

    // Return all currency short codes
    getCurrencyShortCodes() {
        return [
            "EUR", "USD", "JPY", "BGN", "CZK", "DKK", "GBP", "HUF", "PLN", "RON", "SEK", "CHF", "ISK", "NOK", "HRK",
            "RUB", "TRY", "AUD", "BRL", "CAD", "CNY", "HKD", "IDR", "ILS", "INR", "KRW", "MXN", "MYR", "NZD", "PHP",
            "SGD", "THB", "ZAR"
        ];
    }

    loadRates() {
        // @TODO Load Local Rates

        if (localStorage.getItem("savedRates") !== null &&
            localStorage.getItem("savedRatesTimestamp") !== null &&
            localStorage.getItem("savedRatesTimestamp") > (Date.now() - (60 * 60 * 24 * 1000)))
        {
            console.log("Loading Saved Rates");
            this.rates.rates = JSON.parse(localStorage.getItem("savedRates"));

        } else {
            // @TODO We do not have any local rates stored
            console.log("We have no rates");
            this.refreshRates();
        }
    }

    refreshRates() {
        // @TODO Try to Refresh if out of date
        let req = new XMLHttpRequest();
        let that = this;

        req.addEventListener("load", function() {
            let parser = new DOMParser();
            let xmlDoc = parser.parseFromString(this.responseText, "text/xml");

            let fields = xmlDoc
                .getElementsByTagName("Cube")[0]
                .getElementsByTagName("Cube")[0]
                .getElementsByTagName("Cube");

            for (let i = 0; i < fields.length; i++) {
                that.rates.addRate(
                    fields[i].getAttribute("currency"),
                    fields[i].getAttribute("rate")
                );
            }

            // Save rates & timestamp locally
            localStorage.setItem("savedRates", JSON.stringify(that.rates.getRates()));
            localStorage.setItem("savedRatesTimestamp", Date.now().toString());
        });

        req.open("GET", ECB_RATES, true);
        req.send();
    }
}

class Rates {
    constructor() {
        this.rates = {
            "EUR" : 1
        };

        this.flagPath = "assets/img/flags/";
    }

    addRate(currency, rate) {
        this.rates[currency] = rate;
    }

    // Return rate for given currency, false if conversion rate not known
    getRate(currency) {
        if (this.rates[currency] === undefined) {
            return false;
        }

        return this.rates[currency];
    }

    getRates() {
        return this.rates;
    }

    getFlag(currency) {
        return this.flagPath + currency + ".svg";
    }
}