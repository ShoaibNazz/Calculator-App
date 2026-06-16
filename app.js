let InputDisplay = document.querySelector("#display");
let BTNS = document.querySelectorAll(".buttons");


// Button Click logic

function appendValue(value) {
    InputDisplay.value += value;
}

// Calculate function

function calculate() {
    try {
        InputDisplay.value = eval(InputDisplay.value)

    }
    catch {
        InputDisplay.value = "Error";
    }
}

// Clear Display section 

function clearDisplay() {
    InputDisplay.value = "";
}

// Last delete function

function deleteLast() {
    InputDisplay.value = InputDisplay.value.slice(0, -1);
}
