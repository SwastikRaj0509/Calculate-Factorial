function calcIterative() {
    let num = parseInt(document.getElementById("numberInput").value);
    let result = document.getElementById("result");

    if (isNaN(num) || num < 0) {
        result.innerText = "⚠️ Enter a valid non-negative number!";
        return;
    }

    let fact = 1;

    for (let i = 1; i <= num; i++) {
        fact *= i;
    }

    result.innerText = "Iteration Result: " + fact;
}

function factorialRecursive(n) {
    if (n === 0 || n === 1) return 1;
    return n * factorialRecursive(n - 1);
}

function calcRecursive() {
    let num = parseInt(document.getElementById("numberInput").value);
    let result = document.getElementById("result");

    if (isNaN(num) || num < 0) {
        result.innerText = "⚠️ Enter a valid non-negative number!";
        return;
    }

    let fact = factorialRecursive(num);
    result.innerText = "Recursion Result: " + fact;
}