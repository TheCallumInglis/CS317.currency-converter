const amountFromInput = document.getElementById('amountFromInput');
const currencyFromInput = document.getElementById('currencyFromInput');

const amountToInput = document.getElementById('amountToInput');
const currencyToInput = document.getElementById('currencyToInput');

// EUR TO x Exchange RATES
const rates = {
    "EUR" : 1,
    "GBP" : 0.88383,
    "PLN" : 4.5304
}

// Reset Calculator
const clear = function () {
    amountFromInput.value = "";
    currencyFromInput.value = "GBP";

    amountToInput.value = "";
    currencyToInput.value = "EUR";
}

// Record Keypress
const key = function(keypress) {
    amountFromInput.value += keypress;
}

// Convert from given to target currency
const convert = function(amountFrom, currencyFrom, currencyTo) {
    let amountFromEUR = amountFrom / rates[currencyFrom]; // Convert to Euro
    return amountFromEUR * rates[currencyTo]; // Convert from Euro to target currency
}

// Retrieve target amount & populate form
const calculate = function(){
    let estimate = convert( amountFromInput.value,  currencyFromInput.value,
                            currencyToInput.value);

    amountToInput.value = Math.round(estimate);
}

