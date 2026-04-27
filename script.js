document.addEventListener("DOMContentLoaded", () => {

    // SIP ELEMENTS
    const amount = document.getElementById("sipAmount");
    const time = document.getElementById("sipTime");
    const rate = document.getElementById("sipRate");

    function calculateSIP() {
        let P = Number(amount.value);
        let r = Number(rate.value) / 100 / 12;
        let n = Number(time.value) * 12;

        let futureValue = P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
        let invested = P * n;
        let returns = futureValue - invested;

        document.getElementById("totalInvest").innerText = invested.toFixed(0);
        document.getElementById("returns").innerText = returns.toFixed(0);
        document.getElementById("totalValue").innerText = futureValue.toFixed(0);
        document.getElementById("circleValue").innerText = "₹" + futureValue.toFixed(0);

        let percent = (returns / futureValue) * 100;

        document.querySelector(".circle").style.background =
            `conic-gradient(#00b894 ${percent}%, #ddd ${percent}%)`;
    }

    function updateSIPUI() {
        document.getElementById("amountVal").innerText = "₹" + amount.value;
        document.getElementById("timeVal").innerText = time.value + " Years";
        document.getElementById("rateVal").innerText = rate.value + "%";
        calculateSIP();
    }

    amount.addEventListener("input", updateSIPUI);
    time.addEventListener("input", updateSIPUI);
    rate.addEventListener("input", updateSIPUI);

    updateSIPUI();


    // PPF
    const ppfAmount = document.getElementById("ppfAmount");
    const ppfTime = document.getElementById("ppfTime");

    function calculatePPF() {
        let P = Number(ppfAmount.value);
        let r = 7.1 / 100;
        let n = Number(ppfTime.value);

        let total = 0;
        for (let i = 1; i <= n; i++) {
            total = (total + P) * (1 + r);
        }

        document.getElementById("ppfResult").innerText = total.toFixed(0);
    }

    function updatePPFUI() {
        document.getElementById("ppfAmountVal").innerText = "₹" + ppfAmount.value;
        document.getElementById("ppfTimeVal").innerText = ppfTime.value + " Years";
        calculatePPF();
    }

    ppfAmount.addEventListener("input", updatePPFUI);
    ppfTime.addEventListener("input", updatePPFUI);

    updatePPFUI();

});
document.addEventListener('DOMContentLoaded', () => {
    // 1. Handle the Login Form on net-banking.html
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const customerId = document.getElementById('username').value;
            
            // Simulation: Since no DB is connected yet, we treat everyone as a new user
            alert(`Access Denied: Customer ID "${customerId}" is not registered for Net Banking.\n\nPlease click 'Register Now' to create your credentials.`);
        });
    }

    // 2. Handle "Forgot Password" (OTP Logic)
    // This connects to the 'onclick' in the HTML below
   window.handleRegistration = function() {
    // Redirect to the actual registration page
    window.location.href = "register.html";
};

    // 3. Handle "Register" buttons across the site
    window.handleRegistration = function() {
        alert("Redirecting to the Axis Bank Digital Registration Portal...\n\nEnsure you have your Account Number and Debit Card details ready.");
    };
});