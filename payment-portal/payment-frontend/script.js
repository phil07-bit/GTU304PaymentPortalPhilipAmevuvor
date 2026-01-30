const API = "http://localhost/payment-portal/api";

async function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let res = await fetch(`${API}/login.php`, {
        method: "POST",
        body: JSON.stringify({username, password})
    });

    let data = await res.json();

    if (data.token) {
        localStorage.setItem("token", data.token);
        window.location = "dashboard.html";
    } else {
        document.getElementById("msg").innerHTML = "Invalid login";
    }
}

async function checkBalance() {
    let id = document.getElementById("studentId").value;

    let res = await fetch(`${API}/check_balance.php?id=${id}`, {
        headers: { "Authorization": "Bearer " + localStorage.getItem("token") }
    });

    let data = await res.json();
    document.getElementById("balance").innerHTML = "Owed: GHS " + data.balance;
}

async function makePayment() {
    let id = document.getElementById("studentId").value;
    let amount = document.getElementById("amount").value;

    await fetch(`${API}/make_payment.php`, {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + localStorage.getItem("token")
        },
        body: JSON.stringify({
            student_id: id,
            amount: amount,
            payment_method: "momo",
            reference: "INV" + Math.random()
        })
    });

    alert("Payment Complete");
}

async function loadHistory() {
    let id = document.getElementById("studentId").value;

    let res = await fetch(`${API}/transactions.php?id=${id}`, {
        headers: { "Authorization": "Bearer " + localStorage.getItem("token") }
    });

    let list = await res.json();

    let html = "<ul>";
    list.forEach(t => {
        html += `<li>GHS ${t.amount} - ${t.payment_method}</li>`;
    });
    html += "</ul>";

    document.getElementById("history").innerHTML = html;
}
