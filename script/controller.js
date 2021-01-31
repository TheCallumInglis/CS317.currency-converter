'use strict';
/*global Model, View*/

let model, view;

const initialise = e => {
    model = new Model();
    view = new View();

    model.initCurrency();

    view.setupClearBtn(()=>{
        view.clear();
        model.clearSavedCurrency();
    });

    view.setupCalcBtn(()=>{
        // @TODO Error Handling
        view.showConversion(model.convert(view.getValues()));
    });

    view.setupKeypressBtn();

    view.setupCurrencyChange(event => {
        model.saveCurrency("currencyFrom", event.target.value);
    }, event => {
        model.saveCurrency("currencyTo", event.target.value);
    });

    view.setupCurrency(model.getCurrency());
};

window.addEventListener("load", initialise);