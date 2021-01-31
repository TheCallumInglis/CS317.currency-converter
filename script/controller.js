'use strict';
/*global Model, View*/

let model, view;

const initialise = () => {
    model = new Model();
    view = new View();

    model.initCurrency();
    model.loadRates();

    view.setupCurrencyOptions(model.getCurrencyShortCodes());

    view.setupClearBtn(()=>{
        view.clear();
        model.clearSavedCurrency();
    });

    view.setupCalcBtn(()=>{
        view.showConversion(model.convert(view.getValues()));
    });

    view.setupKeypressBtn();

    view.setupCurrencyChange(
        event => {
        model.saveField("currencyFrom", event.target.value);
    }, event => {
        model.saveField("currencyTo", event.target.value);
    }, event => {
        model.saveField("bankFee", event.target.value);
    });

    view.setupSavedFields(model.getSavedFields());
};

window.addEventListener("load", initialise);