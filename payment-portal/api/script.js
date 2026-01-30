const API_BASE = "http://localhost/payment-api/api/";

/* ------------------------------
   LOGIN
--------------------------------*/
function login() {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    fetch(API_BASE + "login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === "success") {
            localStorage.setItem("token", data.token);
            window.location = "dashboard.html";
        } else {
            document.getElementById("login-message").innerHTML =
                `<div class="alert alert-error">${data.message}</div>`;
        }
    });
}

/* ------------------------------
   LOGOUT
--------------------------------*/
function logout() {
    localStorage.removeItem("token");
    window.location = "index.html";
}

function getAuthHeaders() {
    return {
        "Authorization": "Bearer " + localStorage.getItem("token"),
        "Content-Type": "application/json"
    };
}

/* ------------------------------
   SEARCH STUDENT
--------------------------------*/
function searchStudent() {
    const student_id = document.getElementById("searchStudentID").value;

    fetch(API_BASE + "check_balance.php", {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ student_id })
    })
    .then(res => res.json())
    .then(data => {
        if (data.error) {
            document.getElementById("searchResult").innerHTML =
            `<div class="alert alert-error">${data.error}</div>`;
        } else {
            document.getElementById("searchResult").innerHTML = `
                <div class="alert alert-success">
                    <strong>${data.student}</strong><br>
                    Balance: <strong>${data.balance}</strong>
                </div>
            `;
        }
    });
}

/* ------------------------------
   MAKE PAYMENT
--------------------------------*/
function makePayment() {
    const student_id = document.getElementById("searchStudentID").value;
    const amount = document.getElementById("paymentAmount").value;

    fetch(API_BASE + "make_payment.php", {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ student_id, amount })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("paymentMessage").innerHTML =
            `<div class="alert ${data.status === 'success' ? 'alert-success' : 'alert-error'}">
                ${data.message}
            </div>`;
    });
}

/* ------------------------------
   LOAD TRANSACTIONS
--------------------------------*/
function loadTransactions() {
    const student_id = document.getElementById("searchStudentID").value;

    fetch(API_BASE + "transactions.php?student_id=" + student_id, {
        method: "GET",
        headers: getAuthHeaders()
    })
    .then(res => res.json())
    .then(data => {
        let html = `
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Amount</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
        `;

        data.forEach(row => {
            html += `
                <tr>
                    <td>${row.id}</td>
                    <td>${row.amount}</td>
                    <td>${row.type}</td>
                    <td>${row.status}</td>
                    <td>${row.created_at}</td>
                </tr>
            `;
        });

        html += "</tbody></table>";

        document.getElementById("transactionTable").innerHTML = html;
    });
}

/* ------------------------------
   REFUND TRANSACTION
--------------------------------*/
function refundPayment() {
    const transaction_id = document.getElementById("refundID").value;

    fetch(API_BASE + "refund.php", {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ transaction_id })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("refundMessage").innerHTML =
            `<div class="alert ${data.status === 'success' ? 'alert-success' : 'alert-error'}">
                ${data.message}
            </div>`;
    });
}
