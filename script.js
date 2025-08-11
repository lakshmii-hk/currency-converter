const apiUrl = 'https://open.er-api.com/v6/latest/USD';
let currencyData = {};

async function fetchCurrencies() {
  try {
    const res = await fetch(apiUrl);
    const data = await res.json();
    currencyData = data.rates;

    const fromCurrency = document.getElementById('from-currency');
    const toCurrency = document.getElementById('to-currency');

    for (let currency in currencyData) {
      const option1 = document.createElement("option");
      option1.value = currency;
      option1.text = currency;

      const option2 = option1.cloneNode(true);
      fromCurrency.appendChild(option1);
      toCurrency.appendChild(option2);
    }

    fromCurrency.value = "USD";
    toCurrency.value = "INR";
  } catch (error) {
    console.error('Error fetching currency data:', error);
  }
}

function convertCurrency() {
  const amount = parseFloat(document.getElementById('amount').value);
  const from = document.getElementById('from-currency').value;
  const to = document.getElementById('to-currency').value;

  if (isNaN(amount)) {
    alert("Please enter a valid amount.");
    return;
  }

  const convertedAmount = (amount / currencyData[from]) * currencyData[to];
  document.getElementById('result').innerText =
    `${amount} ${from} = ${convertedAmount.toFixed(2)} ${to}`;
}

if (window.location.pathname.includes("convert.html")) {
  fetchCurrencies();
}
