const API_URL = "http://localhost:8080/api/tickets";

async function checkTicket() {
    const ticketId = document.getElementById("ticketIdInput").value.trim();
    const resultBox = document.getElementById("resultBox");
    const title = document.getElementById("statusTitle");
    const msg = document.getElementById("statusMsg");
    const time = document.getElementById("statusTime");

    if (!ticketId) {
        alert("Please enter a Ticket ID");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/validate/${ticketId}`);

        if (response.ok) {
            // TICKET IS REAL
            const ticket = await response.json();

            resultBox.style.display = "block";
            resultBox.className = "status-box valid"; // Green Box
            title.innerText = "✅ VALID TICKET";
            msg.innerText = `${ticket.sourceStation} ➝ ${ticket.destinationStation}`;
            time.innerText = "Fare: ₹" + ticket.amount;
        } else {
            // TICKET IS FAKE
            resultBox.style.display = "block";
            resultBox.className = "status-box invalid"; // Red Box
            title.innerText = "❌ INVALID / FAKE";
            msg.innerText = "This ticket ID does not exist in the system.";
            time.innerText = "Action: Collect Fine";
        }

    } catch (error) {
        console.error("Error:", error);
        alert("Server Error");
    }
}