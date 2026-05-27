const convertBtn = document.getElementById("convertBtn");

const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

const result = document.getElementById("result");

convertBtn.addEventListener("click", convertCurrency);

async function convertCurrency() {

    const amount = amountInput.value;

    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (amount === "" || amount <= 0) {
        alert("Please enter valid amount");
        return;
    }

    result.innerText = "Converting...";

    try {

        const response = await fetch(
            `https://api.exchangerate-api.com/v4/latest/${from}`
        );

        const data = await response.json();

        const rate = data.rates[to];

        const convertedAmount = (amount * rate).toFixed(2);

        result.innerText =
            `${amount} ${from} = ${convertedAmount} ${to}`;

    } catch (error) {

        result.innerText = "Something went wrong!";

    }

}