const API_URL = "http://localhost:8080/api";

// 1. Check Login
const userId = localStorage.getItem("userId");
const username = localStorage.getItem("username");

if (!userId) {
    window.location.href = "index.html";
}

document.getElementById("welcomeUser").innerText = "Welcome, " + username;

// --- NEW FUNCTION: Fetch Real User Balance ---
async function updateBalance() {
    try {
        const response = await fetch(`${API_URL}/users/${userId}`);
        if (response.ok) {
            const user = await response.json();
            // Update the HTML with real database money
            document.getElementById("walletBalance").innerText = user.balance.toFixed(2);
        }
    } catch (error) {
        console.error("Error fetching balance:", error);
    }
}

// --- NEW FUNCTION: Recharge Wallet ---
async function rechargeWallet() {
    const amountStr = prompt("Enter amount to add (₹):");
    if (!amountStr) return; // User cancelled

    const amount = parseFloat(amountStr);
    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount!");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/users/${userId}/recharge`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount: amount })
        });

        if (response.ok) {
            alert("Recharge Successful!");
            updateBalance(); // Refresh the displayed number
        } else {
            alert("Recharge Failed.");
        }
    } catch (e) {
        console.error(e);
        alert("Server Error");
    }
}

// 3. Load Stations
async function loadStations() {
    try {
        const response = await fetch(`${API_URL}/stations`);
        const stations = await response.json();

        const sourceSelect = document.getElementById("sourceSelect");
        const destSelect = document.getElementById("destSelect");

        stations.forEach(station => {
            let option1 = document.createElement("option");
            option1.value = station.id;
            option1.text = station.name;
            sourceSelect.add(option1);

            let option2 = document.createElement("option");
            option2.value = station.id;
            option2.text = station.name;
            destSelect.add(option2);
        });

    } catch (error) {
        console.error("Error loading stations:", error);
    }
}

// 4. Handle Booking
document.getElementById("bookingForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const sourceId = document.getElementById("sourceSelect").value;
    const destId = document.getElementById("destSelect").value;

    if (sourceId === destId) {
        alert("Source and Destination cannot be the same!");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/tickets/book`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                userId: userId,
                sourceId: sourceId,
                destId: destId
            })
        });

        if (response.ok) {
            const data = await response.json();
            const ticket = data.ticket;
            const qrCode = data.qrCode;

            // Show Result
            document.getElementById("ticketPlaceholder").style.display = "none";
            document.getElementById("ticketResult").style.display = "block";

            document.getElementById("tSource").innerText = ticket.sourceStation;
            document.getElementById("tDest").innerText = ticket.destinationStation;
            document.getElementById("tPrice").innerText = ticket.amount;
            document.getElementById("tId").innerText = ticket.ticketId; // Full ID

            document.getElementById("qrImage").src = "data:image/png;base64," + qrCode;

            // REFRESH BALANCE & HISTORY FROM SERVER (Real sync)
            updateBalance();
            loadHistory();

        } else {
            const errorText = await response.text();
            alert("Booking Failed: " + errorText);
        }

    } catch (error) {
        console.error("Error:", error);
    }
});

// 5. Logout
function logout() {
    localStorage.clear();
    window.location.href = "index.html";
}

// 6. Load History
async function loadHistory() {
    try {
        const response = await fetch(`${API_URL}/tickets/user/${userId}`);
        const tickets = await response.json();

        const tableBody = document.getElementById("historyTableBody");
        tableBody.innerHTML = "";

        if (tickets.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="6" class="text-center text-muted">No past journeys found.</td></tr>`;
            return;
        }

        tickets.forEach(t => {
            const dateObj = new Date(t.bookingTime);
            const dateStr = dateObj.toLocaleDateString() + " " + dateObj.toLocaleTimeString();

            const row = `
                <tr>
                    <td>${dateStr}</td>
                    <td>${t.sourceStation}</td>
                    <td>${t.destinationStation}</td>
                    <td>₹${t.amount}</td>
                    <td><span class="badge bg-success">Booked</span></td>
                    <td>
                        <button onclick="showQrModal('${t.ticketId}')" class="btn btn-sm btn-outline-primary">View QR</button>
                    </td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });

    } catch (error) {
        console.error("Error loading history:", error);
    }
}

// Helper: Show QR Modal
async function showQrModal(ticketId) {
    try {
        // 1. Fetch Ticket Data (We need source/dest/amount for the print page)
        // We reuse the validate endpoint because it returns full ticket details
        const resDetails = await fetch(`${API_URL}/tickets/validate/${ticketId}`);
        const ticket = await resDetails.json();

        // 2. Fetch QR Image
        const resQr = await fetch(`${API_URL}/tickets/qr/${ticketId}`);
        const dataQr = await resQr.json();

        if (resQr.ok && resDetails.ok) {
            // Update Modal Image & Text
            document.getElementById("historyQrImage").src = "data:image/png;base64," + dataQr.qrCode;
            document.getElementById("historyTicketId").innerText = ticketId;

            // 3. CONFIGURE THE PRINT BUTTON
            // We pass data via URL parameters (e.g. ticket.html?src=Dadar&dest=Virar...)
            const printBtn = document.getElementById("btnPrintTicket");
            printBtn.onclick = function () {
                const url = `ticket.html?src=${encodeURIComponent(ticket.sourceStation)}&dest=${encodeURIComponent(ticket.destinationStation)}&amt=${ticket.amount}&id=${ticketId}`;
                window.open(url, '_blank'); // Open in new tab
            };

            // Show Modal
            const myModal = new bootstrap.Modal(document.getElementById('qrModal'));
            myModal.show();
        } else {
            alert("Could not load Ticket Details");
        }
    } catch (error) {
        console.error("Error:", error);
    }
}

// --- INITIALIZE PAGE ---
loadStations();
updateBalance(); // Fetch real money on load
loadHistory();