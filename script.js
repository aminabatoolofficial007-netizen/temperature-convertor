/* ==========================================
   DOM Elements
========================================== */

const temperatureInput = document.getElementById("temperature");

const inputUnit = document.getElementById("inputUnit");

const outputUnit = document.getElementById("outputUnit");

const convertBtn = document.getElementById("convertBtn");

const clearBtn = document.getElementById("clearBtn");

const copyBtn = document.getElementById("copyBtn");

const swapBtn = document.getElementById("swapBtn");

const themeToggle = document.getElementById("themeToggle");

const errorMessage = document.getElementById("errorMessage");

const celsiusResult = document.getElementById("celsiusResult");

const fahrenheitResult = document.getElementById("fahrenheitResult");

const kelvinResult = document.getElementById("kelvinResult");

const currentDateTime = document.getElementById("currentDateTime");

const toast = document.getElementById("toast");

/* ==========================================
   Theme Toggle
========================================== */

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeToggle.querySelector("i");

    if (document.body.classList.contains("dark")) {

        icon.classList.remove("fa-moon");

        icon.classList.add("fa-sun");

        localStorage.setItem("theme", "dark");

    } else {

        icon.classList.remove("fa-sun");

        icon.classList.add("fa-moon");

        localStorage.setItem("theme", "light");

    }

});

/* ==========================================
   Load Saved Theme
========================================== */

window.addEventListener("load", () => {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark");

        themeToggle.innerHTML = `<i class="fa-solid fa-sun"></i>`;

    }

});

/* ==========================================
   Live Date & Time
========================================== */

function updateDateTime() {

    const now = new Date();

    currentDateTime.textContent = now.toLocaleString();

}

updateDateTime();

setInterval(updateDateTime, 1000);

/* ==========================================
   Temperature Conversion
========================================== */

function convertTemperature(value, unit) {

    let celsius;
    let fahrenheit;
    let kelvin;

    switch (unit) {

        case "celsius":

            celsius = value;

            fahrenheit = (value * 9 / 5) + 32;

            kelvin = value + 273.15;

            break;

        case "fahrenheit":

            celsius = (value - 32) * 5 / 9;

            fahrenheit = value;

            kelvin = celsius + 273.15;

            break;

        case "kelvin":

            celsius = value - 273.15;

            fahrenheit = (celsius * 9 / 5) + 32;

            kelvin = value;

            break;

    }

    return {

        celsius,

        fahrenheit,

        kelvin

    };

}/* ==========================================
   Validate Absolute Zero
========================================== */

function validateTemperature(value, unit) {

    if (unit === "celsius" && value < -273.15) {

        return "Temperature cannot be below Absolute Zero (-273.15°C).";

    }

    if (unit === "fahrenheit" && value < -459.67) {

        return "Temperature cannot be below Absolute Zero (-459.67°F).";

    }

    if (unit === "kelvin" && value < 0) {

        return "Temperature cannot be below Absolute Zero (0 K).";

    }

    return "";

}

/* ==========================================
   Display Results
========================================== */

function displayResults(results) {

    const selectedOutput = outputUnit.value;

    celsiusResult.textContent = "--";
    fahrenheitResult.textContent = "--";
    kelvinResult.textContent = "--";

    if (selectedOutput === "all") {

        celsiusResult.textContent =
            `${results.celsius.toFixed(2)} °C`;

        fahrenheitResult.textContent =
            `${results.fahrenheit.toFixed(2)} °F`;

        kelvinResult.textContent =
            `${results.kelvin.toFixed(2)} K`;

    }

    else if (selectedOutput === "celsius") {

        celsiusResult.textContent =
            `${results.celsius.toFixed(2)} °C`;

    }

    else if (selectedOutput === "fahrenheit") {

        fahrenheitResult.textContent =
            `${results.fahrenheit.toFixed(2)} °F`;

    }

    else {

        kelvinResult.textContent =
            `${results.kelvin.toFixed(2)} K`;

    }

}

/* ==========================================
   Convert Button
========================================== */

convertBtn.addEventListener("click", () => {

    errorMessage.textContent = "";

    const value = parseFloat(temperatureInput.value);

    if (temperatureInput.value.trim() === "") {

        errorMessage.textContent =
            "Please enter a temperature.";

        return;

    }

    if (isNaN(value)) {

        errorMessage.textContent =
            "Please enter a valid number.";

        return;

    }

    const validationMessage =
        validateTemperature(value, inputUnit.value);

    if (validationMessage !== "") {

        errorMessage.textContent =
            validationMessage;

        return;

    }

    const results =
        convertTemperature(value, inputUnit.value);

    displayResults(results);

});

saveHistory(
    value,
    inputUnit.options[inputUnit.selectedIndex].text,
    results
);
const results = convertTemperature(value, inputUnit.value);

displayResults(results);

saveHistory(
    value,
    inputUnit.options[inputUnit.selectedIndex].text,
    results
);
/* ==========================================
   Enter Key Support
========================================== */

temperatureInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        convertBtn.click();

    }

});
/* ==========================================
   Show Toast Notification
========================================== */

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}

/* ==========================================
   Copy Result
========================================== */

copyBtn.addEventListener("click", () => {

    let resultText = "";

    if (outputUnit.value === "all") {

        resultText =
`Celsius: ${celsiusResult.textContent}
Fahrenheit: ${fahrenheitResult.textContent}
Kelvin: ${kelvinResult.textContent}`;

    }

    else if (outputUnit.value === "celsius") {

        resultText = celsiusResult.textContent;

    }

    else if (outputUnit.value === "fahrenheit") {

        resultText = fahrenheitResult.textContent;

    }

    else {

        resultText = kelvinResult.textContent;

    }

    if (resultText.includes("--")) {

        showToast("Convert a temperature first!");

        return;

    }

    navigator.clipboard.writeText(resultText);

    showToast("Result copied successfully!");

});

/* ==========================================
   Swap Units
========================================== */

swapBtn.addEventListener("click", () => {

    if (outputUnit.value === "all") {

        showToast("Select a specific output unit to swap.");

        return;

    }

    const temp = inputUnit.value;

    inputUnit.value = outputUnit.value;

    outputUnit.value = temp;

    showToast("Units swapped.");

});

/* ==========================================
   Clear All
========================================== */

clearBtn.addEventListener("click", () => {

    temperatureInput.value = "";

    errorMessage.textContent = "";

    celsiusResult.textContent = "--";

    fahrenheitResult.textContent = "--";

    kelvinResult.textContent = "--";

    temperatureInput.focus();

    showToast("All fields cleared.");

});

/* ==========================================
   Auto Focus
========================================== */

window.addEventListener("load", () => {

    temperatureInput.focus();

});

/* ==========================================
   Input Validation
========================================== */

temperatureInput.addEventListener("input", () => {

    errorMessage.textContent = "";

});

/* ==========================================
   Output Unit Change
========================================== */

outputUnit.addEventListener("change", () => {

    if (temperatureInput.value.trim() !== "") {

        convertBtn.click();

    }

});/* ==========================================
   History Elements
========================================== */

const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistory");

/* ==========================================
   Save Conversion
========================================== */

function saveHistory(inputValue, inputType, result) {

    const history = JSON.parse(localStorage.getItem("temperatureHistory")) || [];

    history.unshift({

        input: `${inputValue} ${inputType}`,

        celsius: `${result.celsius.toFixed(2)} °C`,

        fahrenheit: `${result.fahrenheit.toFixed(2)} °F`,

        kelvin: `${result.kelvin.toFixed(2)} K`,

        time: new Date().toLocaleString()

    });

    if(history.length > 10){

        history.pop();

    }

    localStorage.setItem("temperatureHistory", JSON.stringify(history));

    renderHistory();

}

/* ==========================================
   Render History
========================================== */

function renderHistory(){

    const history = JSON.parse(localStorage.getItem("temperatureHistory")) || [];

    historyList.innerHTML = "";

    if(history.length === 0){

        historyList.innerHTML = `
            <li class="empty-history">
                No conversions yet.
            </li>
        `;

        return;

    }

    history.forEach(item=>{

        const li = document.createElement("li");

        li.innerHTML = `
            <strong>${item.input}</strong><br>
            ${item.celsius} |
            ${item.fahrenheit} |
            ${item.kelvin}
            <br>
            <small>${item.time}</small>
        `;

        historyList.appendChild(li);

    });

}

/* ==========================================
   Save History After Conversion
========================================== */

const originalConvert = convertBtn.onclick;

convertBtn.addEventListener("click",()=>{

    const value = parseFloat(temperatureInput.value);

    if(isNaN(value)) return;

    const validation = validateTemperature(value,inputUnit.value);

    if(validation !== "") return;

    const result = convertTemperature(value,inputUnit.value);

    saveHistory(value,inputUnit.options[inputUnit.selectedIndex].text,result);

});

/* ==========================================
   Clear History
========================================== */

clearHistoryBtn.addEventListener("click",()=>{

    localStorage.removeItem("temperatureHistory");

    renderHistory();

    showToast("History Cleared");

});

/* ==========================================
   Initialize App
========================================== */

window.addEventListener("load",()=>{

    renderHistory();

});