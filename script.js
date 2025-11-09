let display = document.getElementById('display');

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        // Replace × with * and ÷ with / for evaluation
        let expression = display.value.replace(/×/g, '*').replace(/÷/g, '/');
        let result = eval(expression);
        
        // Handle division by zero
        if (result === Infinity || result === -Infinity) {
            display.value = 'Error: Division by zero';
            return;
        }
        
        // Format the result to avoid too many decimal places
        if (Number.isInteger(result)) {
            display.value = result;
        } else {
            display.value = result.toFixed(8).replace(/\.?0+$/, '');
        }
    } catch (error) {
        display.value = 'Error';
    }
}

// Add keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Numbers and operators
    if (/[\d\+\-\*\/\.\(\)]/.test(key)) {
        appendToDisplay(key);
    }
    // Enter key for calculation
    else if (key === 'Enter') {
        calculate();
    }
    // Backspace
    else if (key === 'Backspace') {
        backspace();
    }
    // Escape key for clear
    else if (key === 'Escape') {
        clearDisplay();
    }
});