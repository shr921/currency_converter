// 1. Setup Base URL and Selectors
const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// 2. Populate Dropdowns
for (let select of dropdowns) {
    for (let currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;

        // FIXED: Selection logic MUST be inside the loop
        if (select.name === "from" && currCode === "USD") {
            newOption.selected = "selected";
        } else if (select.name === "to" && currCode === "INR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }

    // Add listener for flag change
    select.addEventListener("change", (evt) => {
        updateflag(evt.target);
    });
}

// 3. Update Flag Function
const updateflag = (element) => {
    let curr = element.value;
    let flagcode = countryList[curr];
    let newsrc = `https://flagsapi.com/${flagcode}/flat/64.png`;
    // Scoped search inside the select-container
    let img = element.parentElement.querySelector("img");
    img.src = newsrc;
};

// 4. Update Exchange Rate Function
const updateExchangeRate = async () => {
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;

    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }

    // Construct the URL
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;

    try {
        let response = await fetch(URL);
        if (!response.ok) throw new Error("Network response was not ok");
        
        let data = await response.json();
        let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

        let finalAmount = (amtVal * rate).toFixed(2);
        msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
    } catch (err) {
        msg.innerText = "Error getting rates. Check connection.";
        console.error(err);
    }
};

// 5. Button Event Listener - FIXED: Added the function call
btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    updateExchangeRate();
});

// 6. Initial Load - Load the rate when page opens
window.addEventListener("load", () => {
    updateExchangeRate();
});