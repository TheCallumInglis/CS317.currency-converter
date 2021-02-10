'use strict';

class View {
    constructor() {
        this.flagPath = "assets/img/flags/";

        this.menuPopup = document.getElementById("menuPopup");
        this.blackout = document.getElementById("blackout");

        this.amountFromInput = document.getElementById('amountFromInput');

        this.currencyFromFlag = document.getElementById('currencyFromFlag');
        this.currencyFromInput = document.getElementById('currencyFromInput');
        this.currencyFromList = document.getElementById('currencyFromList');

        this.currencyToFlag = document.getElementById('currencyToFlag');
        this.currencyToInput = document.getElementById('currencyToInput');
        this.currencyToList = document.getElementById('currencyToList');

        this.currencyFromList = document.getElementById('currencyFromList');
        this.currencyToList = document.getElementById('currencyToList');
        this.bankFeeList = document.getElementById('bankFeeList');

        this.lastSyncDateLbl = document.getElementById('lastSyncDateLbl');
        this.lastSyncTimeLbl = document.getElementById('lastSyncTimeLbl');

        this.outOfFocusCurrency = document.getElementById('outOfFocusCurrency');
        this.amountToInput = document.getElementById('amountToInput');
        this.currencyToInput = document.getElementById('currencyToInput');
        this.focusCurrency = document.getElementById('focusCurrency');
        this.bankFeeInput = document.getElementById('bankFeeInput');

        this.navBarToggle = document.getElementById('navBarToggle');

        this.resetDue = false;
    }

    // For each currency, add as option in the select menus, sorted alphabetically
    setupCurrencyOptions(shortCodes) {

        shortCodes.sort().forEach(code => {

            // Currency From
            let flagFrom = document.createElement("IMG");
            flagFrom.src = `${this.flagPath}${code}.svg`;
            flagFrom.alt = `${code} Flag`;
            flagFrom.classList.add("col");
            flagFrom.classList.add("col-4");
            flagFrom.classList.add("flagIcon");

            let textFrom = document.createElement("p");
            textFrom.innerText = code;
            textFrom.classList.add("col");
            textFrom.classList.add("col-8");
            textFrom.classList.add("flagText");

            let buttonFrom = document.createElement("button");
            buttonFrom.text = code;
            buttonFrom.value = code;
            buttonFrom.appendChild(flagFrom);
            buttonFrom.appendChild(textFrom);
            buttonFrom.classList.add("currencyFromBtn");

            this.currencyFromList.append(buttonFrom);

            // Currency To
            let flagTo = document.createElement("IMG");
            flagTo.src = `${this.flagPath}${code}.svg`;
            flagTo.alt = `${code} Flag`;
            flagTo.classList.add("col");
            flagTo.classList.add("col-4");
            flagTo.classList.add("flagIcon");

            let textTo = document.createElement("p");
            textTo.innerText = code;
            textTo.classList.add("col");
            textTo.classList.add("col-8");
            textTo.classList.add("flagText");

            let buttonTo = document.createElement("button");
            buttonTo.text = code;
            buttonTo.value = code;
            buttonTo.appendChild(flagTo);
            buttonTo.appendChild(textTo);
            buttonTo.classList.add("currencyToBtn");

            this.currencyToList.append(buttonTo);
        });
    }

    setupNavBtn(handler) {
        this.navBarToggle.addEventListener("click", handler);
        this.blackout.addEventListener("click", handler);
    }

    setupNavMenus(handlerFrom, handlerTo, handlerFee) {
        document.getElementById('currencyFromBtn').addEventListener("click", handlerFrom);
        document.getElementById('currencyToBtn').addEventListener("click", handlerTo);
        document.getElementById('bankFeeBtn').addEventListener("click", handlerFee);
    }

    setupClearBtn(handler) {
        document.getElementById("clearBtn").addEventListener("click", handler);
    }

    setupCalcBtn(handler) {
        document.getElementById("calcBtn").addEventListener("click", handler);
    }

    setupSyncRatesBtn(handler) {
        document.getElementById("syncRatesBtn").addEventListener("click", handler);
    }

    setupKeypressBtn() {
        const inputButtons = document.querySelectorAll('button[id^=inputBtn]');
        inputButtons.forEach(btn => {
            btn.addEventListener('click', event => {
                this.keypress(event.target.value);
            });
        });
    }

    setupCurrencyPickerBtns(handlerFrom, handlerTo) {
        const currencyFromBtns = document.querySelectorAll('button[class^=currencyFromBtn]');
        currencyFromBtns.forEach(handlerFrom);

        const currencyToBtns = document.querySelectorAll('button[class^=currencyToBtn]');
        currencyToBtns.forEach(handlerTo);
    }

    setupBankFeeBtn(handler) {
        const bankFeeBtns = document.querySelectorAll('button[class^=bankFeeBtn]');
        bankFeeBtns.forEach(btn => {
            btn.addEventListener('click', handler);
        });
    }

    setupSavedFields(values) {
        this.currencyFromFlag.src = this.flagPath + values.currencyFrom + ".svg";
        this.currencyFromFlag.alt = values.currencyFrom;
        this.currencyFromInput.textContent = values.currencyFrom;

        this.currencyToFlag.src = this.flagPath + values.currencyTo + ".svg";
        this.currencyToFlag.alt = values.currencyTo;
        this.currencyToInput.textContent = values.currencyTo;

        this.bankFeeInput.textContent = values.bankFee;

        this.focusCurrency.textContent = values.currencyFrom;
        this.outOfFocusCurrency.textContent = values.currencyTo;
    }

    setupLastSync(timestamp) {
        if (timestamp !== false) {
            let date = new Date(Number(timestamp));

            let year = date.getUTCFullYear();
            let month = "0" + date.getMonth();
            let day = "0" + date.getDay();

            let hours = "0" + date.getHours();
            let minutes = "0" + date.getMinutes();

            this.lastSyncDateLbl.textContent = day.substr(-2) + "/" + month.substr(-2) + "/" + year;
            this.lastSyncTimeLbl.textContent = hours.substr(-2) + ":" + minutes.substr(-2);
        } else {
            this.lastSyncDateLbl.textContent = "Never";
            this.lastSyncTimeLbl.textContent = "";
        }
    }

    showConversion(conversion) {
        if (this.resetDue) {
            return;
        }

        if (!conversion) {
            this.displayError ({
                "result" : false,
                "status" : "error",
                "message" : "Conversion Failure. Try Again."
            });
            return;
        }

        // Adjust font size as required to prevent overflow
        let rounded = Math.round(conversion);
        if (rounded.toString().length > 8) {
            this.amountFromInput.style.fontSize = "65%";
            this.focusCurrency.style.marginTop = "1.9rem";
        }

        this.amountToInput.value = this.amountFromInput.value;
        this.amountFromInput.value = rounded;

        this.focusCurrency.textContent = this.currencyToInput.textContent;
        this.outOfFocusCurrency.textContent = this.currencyFromInput.textContent;

        this.resetDue = true;
    }

    keypress(keypress) {
        // After a calculation is complete, we'll need to reset view before we save any new numbers
        if (this.resetDue) {
            this.amountFromInput.value = "";
            this.amountToInput.value = "--";
            this.outOfFocusCurrency.textContent = this.currencyToInput.textContent;
            this.amountFromInput.style.fontSize = null;
            this.focusCurrency.style.marginTop = null;
            this.resetDue = false;
        }

        // Limit number of chars we can display
        if (this.amountFromInput.value.length > 7) {
            this.displayError ({
                "result" : false,
                "status" : "warning",
                "message" : "Input too long."
            });
            return;
        }

        // Remove any leading 0's by parsing to Int
        this.focusCurrency.textContent = this.currencyFromInput.textContent;
        this.amountFromInput.value = parseInt(this.amountFromInput.value + keypress).toString();
    }

    clear() {
        this.amountFromInput.value = "";
        this.focusCurrency.textContent = this.currencyFromInput.textContent;

        this.amountToInput.value = "--";
        this.outOfFocusCurrency.textContent = this.currencyToInput.textContent;
    }

    getValues() {
        return {
            "amountFrom" : this.amountFromInput.value,
            "currencyFrom" : this.currencyFromInput.textContent,
            "currencyTo" : this.currencyToInput.textContent,
            "bankFee" : this.bankFeeInput.textContent
        };
    }

    getFlagPath() {
        return this.flagPath;
    }

    displayError(response) {
        let statusLbl = document.getElementById("status");

        statusLbl.className = "";
        statusLbl.classList.add(response.status);
        statusLbl.textContent = response.message;

        // Very broken, app won't work so disable buttons
        if (response.halt !== null && response.halt) {
            const inputButtons = document.querySelectorAll('button[id*=Btn]');
            inputButtons.forEach(btn => {
                btn.setAttribute("disabled", "disabled");
                btn.classList.add("disabled");
            });
            return;
        } else {
            const inputButtons = document.querySelectorAll('button[id*=Btn]');
            inputButtons.forEach(btn => {
                btn.removeAttribute("disabled");
                btn.classList.remove("disabled");
            });
        }

        setTimeout(function () {
            statusLbl.className = "";
            statusLbl.classList.add("hidden");
        }, 2000);
    }
}