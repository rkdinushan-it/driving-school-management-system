/**
 * DriveXpert Academy - Unified Admin Dashboard
 */

document.addEventListener("DOMContentLoaded", () => {
    loadVehicles();     // make sure this function exists
    fetchClients();
    loadPayments();
});

// ================= CLIENTS =================
function fetchClients() {
    fetch("http://localhost:8080/client/all")
    .then(res => {
        if (!res.ok) throw new Error("Failed to fetch clients");
        return res.json();
    })
    .then(data => {
        const tableBody = document.getElementById("clientTableBody");
        if (!tableBody) return;

        tableBody.innerHTML = data.map(client => `
            <tr>
                <td style="color: #4285f4; font-weight: bold;">#STU-${client.id}</td>
                <td style="font-weight: 600;">${client.name}</td>
                <td>${client.phone}</td>
                <td><span class="status-badge">Active</span></td>
                <td>
                    <button onclick="deleteClient(${client.id})">🗑️</button>
                </td>
            </tr>
        `).join('');
    })
    .catch(err => console.error("Client fetch error:", err));
}

// ================= PAYMENTS =================
function loadPayments() {
    const tableBody = document.getElementById("paymentTableBody");
    if (!tableBody) return;

    let payments = JSON.parse(localStorage.getItem('driveXpertPayments')) || [];
    tableBody.innerHTML = "";

    if (payments.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center; color:#94a3b8; padding:20px;">
                    No payments recorded yet.
                </td>
            </tr>`;
        return;
    }

    payments.forEach((pay, index) => {
        const row = document.createElement("tr");

        let amount = pay.amount ? pay.amount.toString() : "0";
        let rawAmount = amount.replace('LKR ', '').replace(',', '');
        let formattedAmount = parseFloat(rawAmount || 0).toLocaleString();

        row.innerHTML = `
            <td style="color: #4285f4; font-weight: bold;">
                ${pay.id || '#DX' + (5000 + index)}
            </td>
            <td style="font-weight: 600;">${pay.student || "N/A"}</td>
            <td>LKR ${formattedAmount}</td>
            <td>${pay.date || "-"}</td>
            <td>
                <span style="background: rgba(34,197,94,0.2); color:#22c55e; padding:4px 10px; border-radius:20px;">
                    Paid
                </span>
            </td>
            <td style="text-align:center;">
                <button onclick="deletePayment(${index})" style="color:red;">🗑️</button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

function deletePayment(index) {
    if (!confirm("Delete this payment?")) return;

    let payments = JSON.parse(localStorage.getItem('driveXpertPayments')) || [];
    payments.splice(index, 1);
    localStorage.setItem('driveXpertPayments', JSON.stringify(payments));

    loadPayments();
}

// ================= DELETE =================
function deleteClient(id) {
    if (!confirm("Delete this client?")) return;

    fetch(`http://localhost:8080/client/delete/${id}`, {
        method: "DELETE"
    })
    .then(res => {
        if (res.ok) fetchClients();
        else throw new Error("Delete failed");
    })
    .catch(err => console.error(err));
}

function deleteVehicle(id) {
    if (!confirm("Remove this vehicle?")) return;

    fetch(`http://localhost:8080/vehicle/delete/${id}`, {
        method: "DELETE"
    })
    .then(res => {
        if (res.ok) loadVehicles();
    })
    .catch(err => console.error(err));
}

// ================= OPTIONAL =================
// Add this if missing (VERY IMPORTANT)
function loadVehicles() {
    console.log("loadVehicles() not implemented yet");
}