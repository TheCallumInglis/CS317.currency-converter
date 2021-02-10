'use strict';
/*global Model, View*/

let model, view;

const serviceWorker = () => {
    if('serviceWorker' in navigator) {
        navigator.serviceWorker
            .register('sw.js')
            .then(function() {
                console.log("Service Worker Registered");
            });
    }
};

const initialise = () => {
    serviceWorker();

    model = new Model();
    view = new View();

    model.initCurrency();
    model.loadRates(view.displayError);

    view.setupCurrencyOptions(model.getCurrencyShortCodes());

    view.setupNavBtn(() => {
        view.menuPopup.classList.toggle('hidden');
        view.blackout.classList.toggle('hidden');
        view.navBarToggle.classList.toggle("change");
    });

    view.setupNavMenus(
        () => {
            view.currencyFromList.classList.toggle('hidden');
        },
        () => {
            view.currencyToList.classList.toggle('hidden');
        },
        () => {
            view.bankFeeList.classList.toggle('hidden');
        }
    );

    view.setupClearBtn(()=>{
        view.clear();
        // model.clearSavedCurrency(); // If you wanted to reset saved currencies, you could do this here
    });

    view.setupCalcBtn(()=>{
        let values = view.getValues();
        if (parseInt(values.amountFrom) !== 0) {
            let conversion = model.convert(values);
            view.showConversion(conversion);
        }
    });

    view.setupSyncRatesBtn(
        () => {
            model.refreshRates(view.displayError, view.setupLastSync);
            view.setupLastSync(model.getLastSync());

            view.menuPopup.classList.toggle('hidden');
            view.blackout.classList.toggle('hidden');
            view.navBarToggle.classList.toggle("change");
        }
    );

    view.setupKeypressBtn();

    view.setupCurrencyPickerBtns(
        btn => {
            btn.addEventListener('click', () => {
                this.currencyFromFlag.src = `${view.getFlagPath() + btn.value}.svg`;
                this.currencyFromFlag.alt = btn.value;
                this.currencyFromInput.textContent = btn.value;
                this.currencyFromList.classList.add("hidden");

                this.amountFromInput.value = "0";
                this.focusCurrency.textContent = btn.value;

                this.amountToInput.value = "--";
                this.outOfFocusCurrency.textContent = this.currencyToInput.textContent;
                model.saveField("currencyFrom", btn.value);
            });
        },
        btn => {
            btn.addEventListener('click', () => {
                this.currencyToFlag.src = `${view.getFlagPath() + btn.value}.svg`;
                this.currencyToFlag.alt = btn.value;
                this.currencyToInput.textContent = btn.value;
                this.currencyToList.classList.add("hidden");

                this.amountFromInput.value = "0";
                this.focusCurrency.textContent = this.currencyFromInput.textContent;

                this.amountToInput.value = "--";
                this.outOfFocusCurrency.textContent = btn.value;

                model.saveField("currencyTo", btn.value);
            });
        }
    );

    view.setupBankFeeBtn(
        event => {
            this.bankFeeInput.textContent = event.target.value;
            this.bankFeeList.classList.add("hidden");

            this.amountFromInput.value = "0";
            this.focusCurrency.textContent = this.currencyFromInput.textContent;

            this.amountToInput.value = "--";
            this.outOfFocusCurrency.textContent = this.currencyToInput.textContent;

            model.saveField("bankFee", event.target.value);
        }
    );

    view.setupSavedFields(model.getSavedFields());
    view.setupLastSync(model.getLastSync());
};

window.addEventListener("load", initialise);