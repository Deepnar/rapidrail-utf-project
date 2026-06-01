const API_URL = "http://localhost:8080/api";

// 1. Check Login
const userId = localStorage.getItem("userId");
const username = localStorage.getItem("username");

if (!userId) {
    window.location.href = "index.html";
}

document.getElementById("welcomeUser").innerText = "Welcome, " + username;

// --- UPDATE BALANCE FROM DATABASE ---
async function updateBalance() {
    try {
        const response = await fetch(`${API_URL}/users/${userId}`);
        if (response.ok) {
            const user = await response.json();
            document.getElementById("walletBalance").innerText = user.balance.toFixed(2);
        }
    } catch (error) {
        console.error("Error fetching balance:", error);
    }
}

// --- RAZORPAY PAYMENT MODAL ---
async function rechargeWallet() {
    // Show payment modal
    const modal = new bootstrap.Modal(document.getElementById('paymentModal'));
    modal.show();
}

// Initialize payment form and preset buttons - CONSOLIDATED AT END


// Handle payment form submission
async function handlePaymentSubmit() {
    const amountInput = document.getElementById('amountInput');
    const amount = parseFloat(amountInput.value);

    if (!amount || amount <= 0) {
        showNotification("Please enter a valid amount", "danger");
        return;
    }

    try {
        // Disable submit button
        const submitBtn = document.querySelector('#paymentForm button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = "Processing...";

        // Step 1: Initiate Payment
        const initiateResponse = await fetch(`${API_URL}/payments/initiate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userId: parseInt(userId),
                amount: amount
            })
        });

        const initiateData = await initiateResponse.json();

        if (!initiateData.success) {
            throw new Error(initiateData.message || 'Failed to initiate payment');
        }

        console.log('Payment initiated:', initiateData);

        // Step 2: Open Razorpay Checkout
        const options = {
            key: initiateData.keyId,
            amount: amount * 100,
            currency: 'INR',
            name: 'RapidRail',
            description: `Add ₹${amount} to your vault`,
            order_id: initiateData.orderId,
            handler: function (response) {
                handlePaymentSuccess(response, amount);
            },
            prefill: {
                email: '',
                contact: ''
            },
            theme: {
                color: '#0d6efd'
            },
            modal: {
                ondismiss: function () {
                    showNotification('Payment cancelled', 'info');
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                }
            }
        };

        const razorpay = new Razorpay(options);
        razorpay.open();

    } catch (error) {
        console.error('Error:', error);
        showNotification(error.message || 'Failed to process payment', 'danger');
        const submitBtn = document.querySelector('#paymentForm button[type="submit"]');
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
}

// Handle successful payment
async function handlePaymentSuccess(response, amount) {
    try {
        console.log('Payment response:', response);

        // Step 3: Verify payment on backend
        const verifyResponse = await fetch(`${API_URL}/payments/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                orderId: response.razorpay_order_id,
                paymentId: response.razorpay_payment_id,
                signature: response.razorpay_signature
            })
        });

        const verifyData = await verifyResponse.json();

        if (verifyData.success) {
            showNotification(`✓ Payment successful! ₹${amount} added to your vault`, 'success');

            // Close modal
            const modal = bootstrap.Modal.getInstance(document.getElementById('paymentModal'));
            if (modal) modal.hide();

            // Reset form
            document.getElementById('paymentForm').reset();
            document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));

            // Update balance
            updateBalance();

        } else {
            throw new Error(verifyData.message || 'Payment verification failed');
        }

    } catch (error) {
        console.error('Verification error:', error);
        showNotification('Payment completed but verification failed. Contact support.', 'warning');
    }
}

// Show notification
function showNotification(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-notification`;
    alertDiv.innerHTML = `
        <div class="d-flex justify-content-between align-items-center">
            <span>${message}</span>
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    document.body.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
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

// 4. Handle Booking Function
async function handleBookingSubmit(e) {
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
}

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

// --- CONSOLIDATED INITIALIZATION ---
document.addEventListener('DOMContentLoaded', function () {
    // 1. Load page data
    loadStations();
    updateBalance();
    loadHistory();

    // 2. Attach preset button listeners
    const presetBtns = document.querySelectorAll('.preset-btn');
    const amountInput = document.getElementById('amountInput');
    const paymentForm = document.getElementById('paymentForm');

    if (presetBtns.length > 0 && paymentForm) {
        // Preset button clicks
        presetBtns.forEach(btn => {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                const amount = this.getAttribute('data-amount');
                amountInput.value = amount;

                // Update active state
                presetBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            });
        });

        // Remove active state when user manually types
        amountInput.addEventListener('input', function () {
            presetBtns.forEach(b => b.classList.remove('active'));
        });

        // Payment form submission
        paymentForm.addEventListener('submit', function (e) {
            e.preventDefault();
            handlePaymentSubmit();
        });
    }

    // 3. Attach booking form listener
    const bookingForm = document.getElementById("bookingForm");
    if (bookingForm) {
        bookingForm.addEventListener("submit", handleBookingSubmit);
    }
});